import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { generateClientSdkVersionTwoPointZero } from "@osdk/generator";
import { OntologyIrToFullMetadataConverter } from "@osdk/generator-converters.ontologyir";

export const ONTOLOGY_RID = "ri.ontology.main.ontology.isic-9499";
export const ONTOLOGY_API_NAME = "isic-9499";
export const ONTOLOGY_DISPLAY_NAME = "ISIC-9499 Membership Organizations Ontology";
export const ONTOLOGY_DESCRIPTION =
  "Palantir Foundry OSDK ontology for cloud-itonami/app-itonami-cloud-itonami-isic-9499 (AWAI-4352 / JUN-1504 / AWAI-3658): membership organization governance, iryo-taima-advocacy yakuwari authority, Green-Cross Security, and Credential Cards.";

type OntologyIr = Parameters<typeof OntologyIrToFullMetadataConverter.getFullMetadataFromIr>[0];

export interface SdkTreeFile {
  path: string;
  bytes: Buffer;
}

export interface SdkManifest {
  ontologyRid: string;
  ontologyApiName: string;
  ontologyDisplayName: string;
  ontologySha256: string;
  sdkTreeSha256: string;
  fileCount: number;
  objectTypeCount: number;
  linkTypeCount: number;
  actionTypeCount: number;
  files: Array<{ path: string; sha256: string }>;
}

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");
const makerBin = join(repoRoot, "node_modules", ".bin", "maker");

export function sha256Hex(data: Buffer | string): string {
  return createHash("sha256").update(data).digest("hex");
}

export async function listSdkTreeFiles(directory: string): Promise<SdkTreeFile[]> {
  const entries = (await readdir(directory, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => {
      const relDir = entry.parentPath.slice(directory.length).replace(/^\/+/, "");
      return (relDir ? join(relDir, entry.name) : entry.name).replaceAll("\\", "/");
    })
    .filter((rel) => rel !== "dist" && !rel.startsWith("dist/"))
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

  return Promise.all(
    entries.map(async (rel) => ({
      path: rel,
      bytes: await readFile(join(directory, rel)),
    })),
  );
}

export function computeSdkTreeSha256(files: readonly SdkTreeFile[]): string {
  const hash = createHash("sha256");
  for (const { path, bytes } of files) {
    hash.update(`${path}\0${bytes.length}\0`).update(bytes);
  }
  return hash.digest("hex");
}

async function generateInto(directory: string) {
  const ontologyPath = join(directory, "ontology.json");
  execFileSync(
    makerBin,
    ["-i", join(osdkDir, "ontology.mts"), "-o", ontologyPath],
    { cwd: directory, stdio: "inherit" },
  );

  const rawOntologyJson = await readFile(ontologyPath, "utf8");
  const { ontology } = JSON.parse(rawOntologyJson) as { ontology: OntologyIr };
  const metadata = OntologyIrToFullMetadataConverter.getFullMetadataFromIr(
    structuredClone(ontology),
  );
  metadata.ontology = {
    ...metadata.ontology,
    rid: ONTOLOGY_RID,
    apiName: ONTOLOGY_API_NAME,
    displayName: ONTOLOGY_DISPLAY_NAME,
    description: ONTOLOGY_DESCRIPTION,
  };

  const sdkDir = join(directory, "sdk");
  await generateClientSdkVersionTwoPointZero(
    metadata,
    `${ONTOLOGY_API_NAME}/1`,
    {
      async mkdir(dirPath, options) {
        await mkdir(dirPath, options);
      },
      readdir,
      writeFile,
    },
    sdkDir,
    "module",
  );

  const files = await listSdkTreeFiles(sdkDir);
  const ontologySha256 = sha256Hex(rawOntologyJson);
  const sdkTreeSha256 = computeSdkTreeSha256(files);

  const manifest: SdkManifest = {
    ontologyRid: ONTOLOGY_RID,
    ontologyApiName: ONTOLOGY_API_NAME,
    ontologyDisplayName: ONTOLOGY_DISPLAY_NAME,
    ontologySha256,
    sdkTreeSha256,
    fileCount: files.length,
    objectTypeCount: Object.keys(metadata.objectTypes).length,
    linkTypeCount: Object.values(metadata.objectTypes).reduce(
      (sum, o) => sum + o.linkTypes.length,
      0,
    ),
    actionTypeCount: Object.keys(metadata.actionTypes).length,
    files: files.map(({ path, bytes }) => ({
      path: `sdk/${path}`,
      sha256: sha256Hex(bytes),
    })),
  };

  return {
    rawOntologyJson,
    sdkDir,
    files,
    ontologySha256,
    sdkTreeSha256,
    manifest,
    manifestJson: `${JSON.stringify(manifest, null, 2)}\n`,
  };
}

export async function runGenerateSdk(writeMode: boolean): Promise<SdkManifest> {
  const workRoot = await mkdtemp(join(tmpdir(), "isic9499-osdk-"));
  const firstDir = join(workRoot, "first");
  const secondDir = join(workRoot, "second");
  await mkdir(firstDir, { recursive: true });
  await mkdir(secondDir, { recursive: true });

  try {
    const first = await generateInto(firstDir);
    const second = await generateInto(secondDir);

    if (
      first.rawOntologyJson !== second.rawOntologyJson ||
      first.ontologySha256 !== second.ontologySha256 ||
      first.sdkTreeSha256 !== second.sdkTreeSha256 ||
      first.files.length !== second.files.length ||
      first.files.some(
        ({ path, bytes }, idx) =>
          path !== second.files[idx].path || !bytes.equals(second.files[idx].bytes),
      )
    ) {
      throw new Error("Isolated OSDK generation runs produced non-deterministic outputs");
    }

    const targetOntologyJson = join(osdkDir, "ontology.json");
    const targetManifestJson = join(osdkDir, "sdk-manifest.json");
    const targetSdkDir = join(osdkDir, "sdk");

    if (writeMode) {
      await writeFile(targetOntologyJson, first.rawOntologyJson, "utf8");
      await writeFile(targetManifestJson, first.manifestJson, "utf8");
      await rm(targetSdkDir, { recursive: true, force: true });
      await cp(first.sdkDir, targetSdkDir, { recursive: true });
      console.log(
        `[osdk:generate-sdk] wrote ontology.json (${first.ontologySha256}), sdk-manifest.json, and ${first.files.length} SDK files (sdkTreeSha256=${first.sdkTreeSha256})`,
      );
    } else {
      const committedOntology = await readFile(targetOntologyJson, "utf8").catch(() => undefined);
      if (committedOntology !== first.rawOntologyJson) {
        throw new Error(
          "Checked-in osdk/ontology.json differs from @osdk/maker output; run pnpm run osdk:generate-sdk",
        );
      }
      const committedManifest = await readFile(targetManifestJson, "utf8").catch(() => undefined);
      if (committedManifest !== first.manifestJson) {
        throw new Error(
          "Checked-in osdk/sdk-manifest.json differs from generated manifest; run pnpm run osdk:generate-sdk",
        );
      }
      const committedFiles = await listSdkTreeFiles(targetSdkDir).catch(() => []);
      if (
        committedFiles.length !== first.files.length ||
        first.files.some(
          ({ path, bytes }, idx) =>
            path !== committedFiles[idx].path || !bytes.equals(committedFiles[idx].bytes),
        )
      ) {
        throw new Error(
          "Checked-in osdk/sdk/** differs from @osdk/generator output; run pnpm run osdk:generate-sdk",
        );
      }
      console.log(
        `[osdk:verify-sdk] verified ${committedFiles.length} SDK files + ontology.json + sdk-manifest.json (ontologySha256=${first.ontologySha256}, sdkTreeSha256=${first.sdkTreeSha256})`,
      );
    }

    return first.manifest;
  } finally {
    await rm(workRoot, { recursive: true, force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const verifyMode = process.argv.includes("--verify");
  await runGenerateSdk(!verifyMode);
}
