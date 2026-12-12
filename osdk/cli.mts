// Typed Palantir OSDK CLI for cloud-itonami/app-itonami-cloud-itonami-isic-9499.
// Supports: `validate`, `summary`, and `dry-run`.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  computeSdkTreeSha256,
  listSdkTreeFiles,
  ONTOLOGY_API_NAME,
  ONTOLOGY_RID,
  sha256Hex,
  type SdkManifest,
} from "./generate-sdk.mts";
import { createIsic9499Runtime } from "./runtime.mts";
import {
  $Actions,
  $Objects,
  $ontologyRid,
  BlueprintRecord,
  EdnArtifactIndex,
  GovernanceDecisionReceipt,
  IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem,
  PhysicsCasesItem,
  recordGovernanceDecisionReceipt,
} from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

async function loadManifest(): Promise<SdkManifest> {
  return JSON.parse(await readFile(join(osdkDir, "sdk-manifest.json"), "utf8")) as SdkManifest;
}

async function verifyArtifacts(): Promise<SdkManifest> {
  const rawOntology = await readFile(join(osdkDir, "ontology.json"), "utf8");
  const manifest = await loadManifest();
  const sdkFiles = await listSdkTreeFiles(join(osdkDir, "sdk"));

  assert.equal($ontologyRid, ONTOLOGY_RID);
  assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
  assert.equal(manifest.ontologyApiName, ONTOLOGY_API_NAME);
  assert.equal(manifest.ontologySha256, sha256Hex(rawOntology));
  assert.equal(manifest.sdkTreeSha256, computeSdkTreeSha256(sdkFiles));
  assert.equal(manifest.fileCount, sdkFiles.length);
  return manifest;
}

export async function runSummary(): Promise<void> {
  const manifest = await verifyArtifacts();
  const runtime = await createIsic9499Runtime({ repoRoot });
  const linkTypes = Object.entries(runtime.metadata.objectTypes)
    .flatMap(([objectType, meta]) => meta.linkTypes.map((link) => `${objectType}.${link.apiName}`))
    .sort();

  console.log(
    JSON.stringify(
      {
        ontologyRid: ONTOLOGY_RID,
        ontologyApiName: ONTOLOGY_API_NAME,
        ontologySha256: manifest.ontologySha256,
        sdkTreeSha256: manifest.sdkTreeSha256,
        sdkFileCount: manifest.fileCount,
        objectTypes: Object.keys($Objects).sort(),
        linkTypes,
        actionTypes: Object.keys($Actions).sort(),
        seed: runtime.seedStats,
        baseUrl: runtime.baseUrl,
      },
      null,
      2,
    ),
  );
}

export async function runDryRun(): Promise<void> {
  const manifest = await verifyArtifacts();
  const runtime = await createIsic9499Runtime({ repoRoot });
  const artifacts = await runtime.client(EdnArtifactIndex).fetchPage();
  assert.equal(artifacts.data.length, 5, "all 5 EDN artifacts must be indexed");

  const yakuwariArtifact = artifacts.data.find(
    (a) => a.relativePath === "hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
  );
  assert.ok(yakuwariArtifact, "yakuwari.edn artifact must be indexed");

  const receiptParams: recordGovernanceDecisionReceipt.Params = {
    receiptId: "receipt:cli-dry-run:001",
    artifactId: yakuwariArtifact.artifactId,
    profileId: "iryo-taima-advocacy",
    actorKind: "MembershipGovernanceGovernor",
    capability: "post_aozora",
    decision: "autonomous",
    egressPermitted: false,
    credentialCardRef: "credcard:awai-vm/aozora-agent-seed",
    policyRef: "ADR-2608130100/ADR-0093/AWAI-3658",
    recordedAt: "2026-12-12T00:00:00Z",
  };

  const dryRunValidation = await runtime
    .client(recordGovernanceDecisionReceipt)
    .applyAction(receiptParams, { $validateOnly: true });
  assert.equal(dryRunValidation.result, "VALID");
  assert.equal(
    runtime.store.objects.GovernanceDecisionReceipt.size,
    0,
    "VALIDATE_ONLY dry-run must not mutate store",
  );

  // Fail-closed negative checks (all VALIDATE_ONLY)
  const egressDenied = await runtime
    .client(recordGovernanceDecisionReceipt)
    .applyAction(
      { ...receiptParams, receiptId: "receipt:neg:egress", egressPermitted: true },
      { $validateOnly: true },
    );
  assert.equal(egressDenied.result, "INVALID");

  const rawSecretDenied = await runtime
    .client(recordGovernanceDecisionReceipt)
    .applyAction(
      {
        ...receiptParams,
        receiptId: "receipt:neg:secret",
        credentialCardRef: `${"sk"}-live-synthetic-fixture-9999`,
      },
      { $validateOnly: true },
    );
  assert.equal(rawSecretDenied.result, "INVALID");

  const blockedCapEscalation = await runtime
    .client(recordGovernanceDecisionReceipt)
    .applyAction(
      {
        ...receiptParams,
        receiptId: "receipt:neg:cap",
        capability: "export_private_keys",
        decision: "autonomous",
      },
      { $validateOnly: true },
    );
  assert.equal(blockedCapEscalation.result, "INVALID");

  console.log(
    JSON.stringify(
      {
        ok: true,
        mode: "VALIDATE_ONLY",
        ontologyRid: ONTOLOGY_RID,
        ontologySha256: manifest.ontologySha256,
        sdkTreeSha256: manifest.sdkTreeSha256,
        mutatedReceipts: runtime.store.objects.GovernanceDecisionReceipt.size,
        policyChecks: {
          positiveDryRunValid: dryRunValidation.result === "VALID",
          greenCrossEgressOffByDefault: egressDenied.result === "INVALID",
          credentialCardRawSecretRefused: rawSecretDenied.result === "INVALID",
          yakuwariBlockedCapabilityRefused: blockedCapEscalation.result === "INVALID",
        },
      },
      null,
      2,
    ),
  );
}

export async function runValidate(): Promise<void> {
  const manifest = await verifyArtifacts();
  const runtime = await createIsic9499Runtime({ repoRoot });

  const [artifacts, blueprints, capabilities, physicsCases] = await Promise.all([
    runtime.client(EdnArtifactIndex).fetchPage(),
    runtime.client(BlueprintRecord).fetchPage(),
    runtime.client(IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem).fetchPage(),
    runtime.client(PhysicsCasesItem).fetchPage(),
  ]);

  assert.equal(artifacts.data.length, 5);
  assert.equal(blueprints.data.length, 1);
  assert.equal(blueprints.data[0].itonamiBlueprintId, "cloud-itonami-isic-9499");
  assert.equal(capabilities.data.length, 11);
  assert.ok(physicsCases.data.length > 0);

  const yakuwariArtifact = artifacts.data.find(
    (a) => a.relativePath === "hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
  );
  assert.ok(yakuwariArtifact, "yakuwari.edn artifact must exist");

  const receiptParams: recordGovernanceDecisionReceipt.Params = {
    receiptId: "receipt:cli-validate:001",
    artifactId: yakuwariArtifact.artifactId,
    profileId: "iryo-taima-advocacy",
    actorKind: "MembershipGovernanceGovernor",
    capability: "post_aozora",
    decision: "autonomous",
    egressPermitted: false,
    credentialCardRef: "credcard:awai-vm/aozora-agent-seed",
    policyRef: "ADR-2608130100/ADR-0093/AWAI-3658",
    recordedAt: "2026-12-12T00:00:00Z",
  };

  // VALIDATE_ONLY -> VALIDATE_AND_EXECUTE
  const validated = await runtime
    .client(recordGovernanceDecisionReceipt)
    .applyAction(receiptParams, { $validateOnly: true });
  assert.equal(validated.result, "VALID");
  assert.equal(runtime.store.objects.GovernanceDecisionReceipt.size, 0);

  const executed = await runtime
    .client(recordGovernanceDecisionReceipt)
    .applyAction(receiptParams, { $returnEdits: true });
  assert.equal(executed.type, "edits");

  const receipts = await runtime.client(GovernanceDecisionReceipt).fetchPage();
  assert.equal(receipts.data.length, 1);
  assert.equal(receipts.data[0].egressPermitted, false);

  // Fail-closed negative checks
  const egressDenied = await runtime
    .client(recordGovernanceDecisionReceipt)
    .applyAction(
      { ...receiptParams, receiptId: "receipt:neg:egress", egressPermitted: true },
      { $validateOnly: true },
    );
  const rawSecretDenied = await runtime
    .client(recordGovernanceDecisionReceipt)
    .applyAction(
      {
        ...receiptParams,
        receiptId: "receipt:neg:secret",
        credentialCardRef: `${"ghp"}_syntheticSecretFixtureToken0001`,
      },
      { $validateOnly: true },
    );
  const blockedCapDenied = await runtime
    .client(recordGovernanceDecisionReceipt)
    .applyAction(
      {
        ...receiptParams,
        receiptId: "receipt:neg:cap",
        capability: "handle_personal_health_data",
        decision: "autonomous",
      },
      { $validateOnly: true },
    );
  assert.equal(egressDenied.result, "INVALID");
  assert.equal(rawSecretDenied.result, "INVALID");
  assert.equal(blockedCapDenied.result, "INVALID");

  console.log(
    JSON.stringify(
      {
        ok: true,
        ontologyRid: ONTOLOGY_RID,
        ontologySha256: manifest.ontologySha256,
        sdkTreeSha256: manifest.sdkTreeSha256,
        objectTypeCount: manifest.objectTypeCount,
        linkTypeCount: manifest.linkTypeCount,
        actionTypeCount: manifest.actionTypeCount,
        seed: runtime.seedStats,
        validatedReceipts: receipts.data.length,
        policyChecks: {
          greenCrossEgressOffByDefault: egressDenied.result === "INVALID",
          credentialCardRawSecretRefused: rawSecretDenied.result === "INVALID",
          yakuwariBlockedCapabilityRefused: blockedCapDenied.result === "INVALID",
        },
      },
      null,
      2,
    ),
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const cmd = process.argv[2] ?? "validate";
  if (cmd === "validate") {
    await runValidate();
  } else if (cmd === "summary") {
    await runSummary();
  } else if (cmd === "dry-run") {
    await runDryRun();
  } else {
    console.error(
      `Usage: node osdk/cli.mts <validate|summary|dry-run> (got ${JSON.stringify(cmd)})`,
    );
    process.exit(1);
  }
}
