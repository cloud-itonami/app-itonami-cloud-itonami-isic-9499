// Repository hygiene gate: fail-closed check across tracked files verifying
// zero .sh/.mjs files, zero forbidden lockfiles, zero committed osdk/sdk/dist/,
// zero legacy package-manager or sh invocations in manifests/workflows/scripts,
// unified pnpm@10.17.1 pin, committed OSDK artifacts, and byte-exact pinned
// SHA-256 of hermes/profiles/iryo-taima-advocacy/scripts/aozora_agent.mts.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_PACKAGE_MANAGER = "pnpm@10.17.1";
const EXPECTED_AOZORA_AGENT_REL = "hermes/profiles/iryo-taima-advocacy/scripts/aozora_agent.mts";
const EXPECTED_AOZORA_IDENTITY_REL =
  "hermes/profiles/iryo-taima-advocacy/scripts/aozora_identity.py";
const EXPECTED_AOZORA_AGENT_SHA256 =
  "7857142ab0d0d059b0234af85954e4e141a45f99f8fa16f5ae27689bc0408ff5";

const FORBIDDEN_LOCKFILES = new Set(["package-lock.json", "yarn.lock", "bun.lock", "bun.lockb"]);
const IGNORED_DIRS = new Set([".git", "node_modules", "dist", "target", ".nbb", ".cpcache"]);
const LEGACY_PM_TOOLS = ["n" + "pm", "ya" + "rn"];
const LEGACY_PM_CALL_RE = new RegExp(
  `(?<![A-Za-z0-9_./-])(?:${LEGACY_PM_TOOLS.join("|")})(?:\\s+(?:ci|install|run|test|exec|add|build|publish|dlx)|["']\\s*,\\s*\\[)`,
);
const SH_INVOCATION_RE = /(?<![A-Za-z0-9_./-])sh\s+[A-Za-z0-9_./-]+\.sh\b/;

export interface LegacyToolFinding {
  file: string;
  line: number;
  text: string;
}

export interface HygieneSummary {
  ok: boolean;
  scanMode: "git-ls-files" | "fs-walk";
  scannedFileCount: number;
  shFiles: string[];
  mjsFiles: string[];
  forbiddenLockfiles: string[];
  committedSdkDistFiles: string[];
  legacyToolCalls: LegacyToolFinding[];
  hasRootPnpmLock: boolean;
  hasPnpmWorkspace: boolean;
  hasOsdkOntology: boolean;
  hasOsdkManifest: boolean;
  aozoraAgentSha256: string;
  aozoraIdentityPinnedSha256: string;
  packageManagers: Record<string, string>;
  errors: string[];
}

const defaultRepoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

async function walkRepoFiles(repoRoot: string, currentDir: string = repoRoot): Promise<string[]> {
  const entries = await readdir(currentDir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      files.push(...(await walkRepoFiles(repoRoot, join(currentDir, entry.name))));
    } else if (entry.isFile()) {
      const rel = join(currentDir, entry.name)
        .slice(repoRoot.length + 1)
        .replaceAll("\\", "/");
      files.push(rel);
    }
  }
  return files.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

async function listRepoFiles(
  repoRoot: string,
): Promise<{ scanMode: "git-ls-files" | "fs-walk"; files: string[] }> {
  if (existsSync(join(repoRoot, ".git"))) {
    const tracked = execFileSync("git", ["-C", repoRoot, "ls-files", "-z"], {
      encoding: "utf8",
    })
      .split("\0")
      .filter(Boolean);
    const untracked = execFileSync(
      "git",
      ["-C", repoRoot, "ls-files", "-z", "--others", "--exclude-standard"],
      { encoding: "utf8" },
    )
      .split("\0")
      .filter(Boolean);
    const merged = [...new Set([...tracked, ...untracked])].sort((a, b) =>
      a < b ? -1 : a > b ? 1 : 0,
    );
    return { scanMode: "git-ls-files", files: merged };
  }
  return { scanMode: "fs-walk", files: await walkRepoFiles(repoRoot) };
}

function shouldScanForLegacyCalls(rel: string): boolean {
  if (rel === "package.json" || rel === "app/package.json") return true;
  if (rel.startsWith(".github/workflows/")) return true;
  if (rel.startsWith("scripts/")) return true;
  if (rel.startsWith("osdk/") && !rel.startsWith("osdk/sdk/")) return true;
  if (rel.startsWith("app/scripts/")) return true;
  return false;
}

export async function runHygieneCheck(repoRoot: string = defaultRepoRoot): Promise<HygieneSummary> {
  const { scanMode, files: allFiles } = await listRepoFiles(repoRoot);

  const shFiles = allFiles.filter((f) => f.endsWith(".sh"));
  const mjsFiles = allFiles.filter((f) => f.endsWith(".mjs"));
  const forbiddenLockfiles = allFiles.filter((f) => FORBIDDEN_LOCKFILES.has(basename(f)));
  const committedSdkDistFiles = allFiles.filter(
    (f) => f === "osdk/sdk/dist" || f.startsWith("osdk/sdk/dist/"),
  );
  const hasRootPnpmLock = existsSync(join(repoRoot, "pnpm-lock.yaml"));
  const hasPnpmWorkspace = existsSync(join(repoRoot, "pnpm-workspace.yaml"));
  const hasOsdkOntology = existsSync(join(repoRoot, "osdk/ontology.json"));
  const hasOsdkManifest = existsSync(join(repoRoot, "osdk/sdk-manifest.json"));

  const legacyToolCalls: LegacyToolFinding[] = [];
  for (const rel of allFiles.filter(shouldScanForLegacyCalls)) {
    const abs = join(repoRoot, rel);
    if (!existsSync(abs)) continue;
    const content = await readFile(abs, "utf8");
    const lines = content.split(/\r?\n/);
    for (let idx = 0; idx < lines.length; idx++) {
      const rawLine = lines[idx];
      const trimmed = rawLine.trim();
      if (trimmed.startsWith("//") || trimmed.startsWith("#") || trimmed.startsWith("*")) {
        continue;
      }
      if (LEGACY_PM_CALL_RE.test(rawLine) || SH_INVOCATION_RE.test(rawLine)) {
        legacyToolCalls.push({
          file: rel,
          line: idx + 1,
          text: trimmed,
        });
      }
    }
  }

  const packageManagers: Record<string, string> = {};
  for (const pkgPath of ["package.json", "app/package.json"]) {
    const pkg = JSON.parse(await readFile(join(repoRoot, pkgPath), "utf8")) as {
      packageManager?: string;
    };
    packageManagers[pkgPath] = String(pkg.packageManager ?? "");
  }

  let aozoraAgentSha256 = "";
  const aozoraAgentPath = join(repoRoot, EXPECTED_AOZORA_AGENT_REL);
  if (existsSync(aozoraAgentPath)) {
    aozoraAgentSha256 = createHash("sha256").update(await readFile(aozoraAgentPath)).digest("hex");
  }

  let aozoraIdentityPinnedSha256 = "";
  const aozoraIdentityPath = join(repoRoot, EXPECTED_AOZORA_IDENTITY_REL);
  if (existsSync(aozoraIdentityPath)) {
    const pyText = await readFile(aozoraIdentityPath, "utf8");
    const m = /"sha256"\s*:\s*"([0-9a-f]{64})"/.exec(pyText);
    aozoraIdentityPinnedSha256 = m?.[1] ?? "";
  }

  const errors: string[] = [];
  if (shFiles.length > 0) {
    errors.push(`Forbidden .sh files found: ${shFiles.join(", ")}`);
  }
  if (mjsFiles.length > 0) {
    errors.push(`Forbidden .mjs files found: ${mjsFiles.join(", ")}`);
  }
  if (forbiddenLockfiles.length > 0) {
    errors.push(`Forbidden lockfiles found: ${forbiddenLockfiles.join(", ")}`);
  }
  if (committedSdkDistFiles.length > 0) {
    errors.push(`Forbidden committed osdk/sdk/dist files found: ${committedSdkDistFiles.join(", ")}`);
  }
  if (!hasRootPnpmLock) {
    errors.push("Root pnpm-lock.yaml is missing");
  }
  if (!hasPnpmWorkspace) {
    errors.push("Root pnpm-workspace.yaml is missing");
  }
  if (!hasOsdkOntology) {
    errors.push("osdk/ontology.json is missing");
  }
  if (!hasOsdkManifest) {
    errors.push("osdk/sdk-manifest.json is missing");
  }
  if (legacyToolCalls.length > 0) {
    errors.push(
      `Legacy package-manager or sh invocations found: ${legacyToolCalls.map((f) => `${f.file}:${f.line}`).join(", ")}`,
    );
  }
  for (const [pkgPath, pm] of Object.entries(packageManagers)) {
    if (pm !== EXPECTED_PACKAGE_MANAGER) {
      errors.push(
        `${pkgPath} packageManager mismatch: expected ${EXPECTED_PACKAGE_MANAGER}, got ${pm}`,
      );
    }
  }
  if (aozoraAgentSha256 !== EXPECTED_AOZORA_AGENT_SHA256) {
    errors.push(
      `${EXPECTED_AOZORA_AGENT_REL} SHA-256 mismatch: expected ${EXPECTED_AOZORA_AGENT_SHA256}, got ${aozoraAgentSha256 || "(missing)"}`,
    );
  }
  if (aozoraIdentityPinnedSha256 !== EXPECTED_AOZORA_AGENT_SHA256) {
    errors.push(
      `${EXPECTED_AOZORA_IDENTITY_REL} VENDOR["sha256"] mismatch: expected ${EXPECTED_AOZORA_AGENT_SHA256}, got ${aozoraIdentityPinnedSha256 || "(missing)"}`,
    );
  }

  return {
    ok: errors.length === 0,
    scanMode,
    scannedFileCount: allFiles.length,
    shFiles,
    mjsFiles,
    forbiddenLockfiles,
    committedSdkDistFiles,
    legacyToolCalls,
    hasRootPnpmLock,
    hasPnpmWorkspace,
    hasOsdkOntology,
    hasOsdkManifest,
    aozoraAgentSha256,
    aozoraIdentityPinnedSha256,
    packageManagers,
    errors,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const summary = await runHygieneCheck();
  console.log(JSON.stringify(summary, null, 2));
  if (!summary.ok) {
    process.exit(1);
  }
}
