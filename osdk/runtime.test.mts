// Palantir Foundry OSDK runtime & fail-closed governance conformance suite
// for cloud-itonami/app-itonami-cloud-itonami-isic-9499.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ActionValidationResponse } from "@osdk/client";
import { describe, test } from "node:test";
import {
  computeSdkTreeSha256,
  listSdkTreeFiles,
  ONTOLOGY_API_NAME,
  ONTOLOGY_RID,
  sha256Hex,
  type SdkManifest,
} from "./generate-sdk.mts";
import { assertSafeLoopbackBaseUrl, createIsic9499Runtime } from "./runtime.mts";
import {
  $Actions,
  $Objects,
  $ontologyRid,
  BlueprintRecord,
  createIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem,
  EdnArtifactIndex,
  GovernanceDecisionReceipt,
  IryoTaimaAdvocacyItonamiCapabilitiesItem,
  IryoTaimaAdvocacyItonamiRecord,
  IryoTaimaAdvocacyYakuwariRecord,
  IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem,
  IryoTaimaAdvocacyYakuwariYakuwariRunnersItem,
  KotobaAppRecord,
  PhysicsCasesItem,
  PhysicsRecord,
  recordGovernanceDecisionReceipt,
} from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
const sdkDir = join(osdkDir, "sdk");

describe("Palantir Foundry OSDK conformance (ISIC-9499 Membership Organizations)", () => {
  test("deterministic SDK manifest and export parity match committed ontology.json", async () => {
    const rawOntology = await readFile(join(osdkDir, "ontology.json"), "utf8");
    const manifest = JSON.parse(
      await readFile(join(osdkDir, "sdk-manifest.json"), "utf8"),
    ) as SdkManifest;
    const sdkFiles = await listSdkTreeFiles(sdkDir);
    const parsedOntology = JSON.parse(rawOntology) as {
      ontology: {
        objectTypes: Record<string, unknown>;
        actionTypes: Record<string, unknown>;
      };
    };

    assert.equal($ontologyRid, ONTOLOGY_RID);
    assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
    assert.equal(manifest.ontologyApiName, ONTOLOGY_API_NAME);
    assert.equal(manifest.ontologySha256, sha256Hex(rawOntology));
    assert.equal(manifest.sdkTreeSha256, computeSdkTreeSha256(sdkFiles));
    assert.equal(manifest.fileCount, sdkFiles.length);
    assert.equal(manifest.files.length, sdkFiles.length);

    assert.equal(
      Object.keys($Objects).length,
      Object.keys(parsedOntology.ontology.objectTypes).length,
    );
    assert.equal(
      Object.keys($Actions).length,
      Object.keys(parsedOntology.ontology.actionTypes).length,
    );

    // Existing dual-mode ObjectTypes preserved intact + GovernanceDecisionReceipt added
    assert.equal(EdnArtifactIndex.apiName, "EdnArtifactIndex");
    assert.equal(BlueprintRecord.apiName, "BlueprintRecord");
    assert.equal(KotobaAppRecord.apiName, "KotobaAppRecord");
    assert.equal(IryoTaimaAdvocacyItonamiRecord.apiName, "IryoTaimaAdvocacyItonamiRecord");
    assert.equal(
      IryoTaimaAdvocacyItonamiCapabilitiesItem.apiName,
      "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    );
    assert.equal(IryoTaimaAdvocacyYakuwariRecord.apiName, "IryoTaimaAdvocacyYakuwariRecord");
    assert.equal(
      IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.apiName,
      "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    );
    assert.equal(
      IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.apiName,
      "IryoTaimaAdvocacyYakuwariYakuwariRunnersItem",
    );
    assert.equal(PhysicsRecord.apiName, "PhysicsRecord");
    assert.equal(PhysicsCasesItem.apiName, "PhysicsCasesItem");
    assert.equal(GovernanceDecisionReceipt.apiName, "GovernanceDecisionReceipt");
    assert.equal(
      recordGovernanceDecisionReceipt.unsanitizedApiName,
      "record-governance-decision-receipt",
    );

    for (let i = 0; i < sdkFiles.length; i++) {
      assert.equal(manifest.files[i].path, `sdk/${sdkFiles[i].path}`);
      assert.equal(manifest.files[i].sha256, sha256Hex(sdkFiles[i].bytes));
    }
  });

  test("seeds all 5 canonical .osdk.mts data modules with full record fidelity", async () => {
    const runtime = await createIsic9499Runtime();

    const [
      artifacts,
      blueprints,
      kotobaApps,
      itonamiProfiles,
      itonamiCaps,
      yakuwariRecords,
      yakuwariCaps,
      yakuwariRunners,
      physicsRecords,
      physicsCases,
    ] = await Promise.all([
      runtime.client(EdnArtifactIndex).fetchPage(),
      runtime.client(BlueprintRecord).fetchPage(),
      runtime.client(KotobaAppRecord).fetchPage(),
      runtime.client(IryoTaimaAdvocacyItonamiRecord).fetchPage(),
      runtime.client(IryoTaimaAdvocacyItonamiCapabilitiesItem).fetchPage(),
      runtime.client(IryoTaimaAdvocacyYakuwariRecord).fetchPage(),
      runtime.client(IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem).fetchPage(),
      runtime.client(IryoTaimaAdvocacyYakuwariYakuwariRunnersItem).fetchPage(),
      runtime.client(PhysicsRecord).fetchPage(),
      runtime.client(PhysicsCasesItem).fetchPage(),
    ]);

    assert.equal(artifacts.data.length, 5);
    assert.equal(blueprints.data.length, 1);
    assert.equal(blueprints.data[0].itonamiBlueprintId, "cloud-itonami-isic-9499");
    assert.equal(blueprints.data[0].itonamiBlueprintIsicRev5, "9499");
    assert.equal(kotobaApps.data.length, 1);
    assert.equal(kotobaApps.data[0].kotobaAppId, "cloud.itonami.isic-9499");
    assert.equal(itonamiProfiles.data.length, 1);
    assert.equal(itonamiProfiles.data[0].profileId, "iryo-taima-advocacy");
    assert.equal(itonamiCaps.data.length, 11);
    assert.equal(yakuwariRecords.data.length, 1);
    assert.equal(yakuwariCaps.data.length, 11);
    assert.equal(yakuwariRunners.data.length, 1);
    assert.equal(physicsRecords.data.length, 1);
    assert.ok(physicsCases.data.length > 0);
  });

  test("typed @osdk/client executes VALIDATE_ONLY -> VALIDATE_AND_EXECUTE and reads back receipt", async () => {
    const runtime = await createIsic9499Runtime();
    const artifacts = await runtime.client(EdnArtifactIndex).fetchPage();
    const yakuwariArtifact = artifacts.data.find(
      (a) => a.relativePath === "hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
    );
    assert.ok(yakuwariArtifact);

    const params: recordGovernanceDecisionReceipt.Params = {
      receiptId: "receipt:test:001",
      artifactId: yakuwariArtifact.artifactId,
      profileId: "iryo-taima-advocacy",
      actorKind: "MembershipGovernanceGovernor",
      capability: "post_aozora",
      decision: "autonomous",
      egressPermitted: false,
      credentialCardRef: "credcard:awai-vm/aozora-agent-seed",
      policyRef: "ADR-2608130100/ADR-0093/AWAI-3658",
      recordedAt: "2026-12-12T09:00:00Z",
    };

    const validation = await runtime
      .client(recordGovernanceDecisionReceipt)
      .applyAction(params, { $validateOnly: true });
    assert.equal(validation.result, "VALID");
    assert.equal(runtime.store.objects.GovernanceDecisionReceipt.size, 0);

    const execution = await runtime
      .client(recordGovernanceDecisionReceipt)
      .applyAction(params, { $returnEdits: true });
    assert.equal(execution.type, "edits");
    assert.equal(execution.addedObjects.length, 1);
    assert.equal(execution.addedObjects[0].objectType, "GovernanceDecisionReceipt");
    assert.equal(execution.addedObjects[0].primaryKey, params.receiptId);

    const applyReqs = runtime.requests.filter((r) =>
      r.pathname.endsWith("/actions/record-governance-decision-receipt/apply"),
    );
    assert.deepEqual(
      applyReqs.map((r) => (r.body?.options as { mode?: string } | undefined)?.mode),
      ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"],
    );

    const receipts = await runtime.client(GovernanceDecisionReceipt).fetchPage();
    assert.equal(receipts.data.length, 1);
    assert.equal(receipts.data[0].$primaryKey, "receipt:test:001");
    assert.equal(receipts.data[0].egressPermitted, false);
    assert.equal(receipts.data[0].credentialCardRef, "credcard:awai-vm/aozora-agent-seed");
  });

  test("negative control 1: Green-Cross Security refuses egressPermitted=true (ADR-2608130100)", async () => {
    const runtime = await createIsic9499Runtime();
    const artifacts = await runtime.client(EdnArtifactIndex).fetchPage();
    const artifactId = artifacts.data[0].artifactId;

    const res = await runtime.client(recordGovernanceDecisionReceipt).applyAction(
      {
        receiptId: "receipt:neg:egress",
        artifactId,
        profileId: "iryo-taima-advocacy",
        actorKind: "MembershipGovernanceGovernor",
        capability: "read_public_sources",
        decision: "autonomous",
        egressPermitted: true,
        credentialCardRef: "credcard:awai-vm/aozora-agent-seed",
        policyRef: "ADR-2608130100",
        recordedAt: "2026-12-12T09:00:00Z",
      },
      { $validateOnly: true },
    );
    assert.equal(res.result, "INVALID");
    assert.ok(
      res.submissionCriteria.some((c) =>
        c.configuredFailureMessage?.includes("green-cross-egress-refused"),
      ),
    );
    assert.equal(runtime.store.objects.GovernanceDecisionReceipt.size, 0);
  });

  test("negative control 2: Credential Cards refuse raw secret material (ADR-0093)", async () => {
    const runtime = await createIsic9499Runtime();
    const artifacts = await runtime.client(EdnArtifactIndex).fetchPage();
    const artifactId = artifacts.data[0].artifactId;

    for (const badRef of [
      `${"sk"}-live-synthetic-fixture-0001`,
      `${"ghp"}_syntheticFixtureToken0001`,
      "Bearer synthetic.jwt.fixture",
      "token=raw-secret-value",
      "plain-unscoped-ref",
    ]) {
      const res = await runtime.client(recordGovernanceDecisionReceipt).applyAction(
        {
          receiptId: "receipt:neg:secret",
          artifactId,
          profileId: "iryo-taima-advocacy",
          actorKind: "MembershipGovernanceGovernor",
          capability: "post_aozora",
          decision: "autonomous",
          egressPermitted: false,
          credentialCardRef: badRef,
          policyRef: "ADR-0093",
          recordedAt: "2026-12-12T09:00:00Z",
        },
        { $validateOnly: true },
      );
      assert.equal(res.result, "INVALID", `Bad credentialCardRef ${badRef} must fail closed`);
    }
    assert.equal(runtime.store.objects.GovernanceDecisionReceipt.size, 0);
  });

  test("negative control 3: blocked yakuwari capabilities cannot be escalated to autonomous", async () => {
    const runtime = await createIsic9499Runtime();
    const artifacts = await runtime.client(EdnArtifactIndex).fetchPage();
    const yakuwariArtifact = artifacts.data.find(
      (a) => a.relativePath === "hermes/profiles/iryo-taima-advocacy/yakuwari.edn",
    );
    assert.ok(yakuwariArtifact);

    for (const cap of [
      "export_private_keys",
      "handle_personal_health_data",
      "reply_aozora",
      "use_signing_identity",
    ]) {
      const capParams: createIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.Params = {
        recordId: `cap:neg:${cap}`,
        artifactId: yakuwariArtifact.artifactId,
        title: cap,
        capability: `:${cap}`,
        decision: ":autonomous",
        note: "attempted escalation",
      };
      const res: ActionValidationResponse = await runtime
        .client(createIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem)
        .applyAction(capParams, { $validateOnly: true });
      assert.equal(res.result, "INVALID", `Escalating blocked capability ${cap} must fail closed`);
      assert.ok(
        res.submissionCriteria.some((c) =>
          c.configuredFailureMessage?.includes("yakuwari-blocked-capability-escalation-refused"),
        ),
      );
    }
  });

  test("negative control 4: loopback-only and port 8788 isolation enforced fail-closed", async () => {
    assert.throws(
      () => assertSafeLoopbackBaseUrl("http://127.0.0.1:8788"),
      /8788/,
    );
    assert.throws(
      () => assertSafeLoopbackBaseUrl("https://api.example.com"),
      /loopback-only/,
    );
    await assert.rejects(
      createIsic9499Runtime({ baseUrl: "http://127.0.0.1:8788" }),
      /8788/,
    );
    await assert.rejects(
      createIsic9499Runtime({ baseUrl: "https://openrouter.ai" }),
      /loopback-only/,
    );
  });
});
