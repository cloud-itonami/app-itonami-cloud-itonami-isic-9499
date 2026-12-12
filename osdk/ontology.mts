// Auto-generated Palantir OSDK (@osdk/maker) ontology for cloud-itonami/app-itonami-cloud-itonami-isic-9499
// Source: EDN-to-Palantir-OSDK (.mts) converter (Kanji Item #655)
// Dual-maintenance mode: .mts is canonical; original .edn retained until repo cutover
import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const double = { type: "double" } as const;
const boolean = { type: "boolean" } as const;

export const ednArtifactIndex = defineObject({
  apiName: "EdnArtifactIndex",
  displayName: "EDN Artifact Index",
  pluralDisplayName: "EDN Artifact Indices",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "relativePath",
  properties: {
    artifactId: string,
    repoId: string,
    relativePath: string,
    sourceSha256: string,
    schemaKind: string,
    dualMaintenanceMode: string,
  },
});

// Source: blueprint.edn (namespace: itonami.blueprint)
export const objBlueprintRecord = defineObject({
  apiName: "BlueprintRecord",
  displayName: "Blueprint Record",
  pluralDisplayName: "Blueprint Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiBlueprintId: string, // :itonami.blueprint/id
    itonamiBlueprintName: string, // :itonami.blueprint/name
    itonamiBlueprintIsicRev5: string, // :itonami.blueprint/isic-rev5
    itonamiBlueprintDomain: string, // :itonami.blueprint/domain
    itonamiBlueprintLicense: string, // :itonami.blueprint/license
    itonamiBlueprintSocialImpact: string, // :itonami.blueprint/social-impact
    itonamiBlueprintGovernor: string, // :itonami.blueprint/governor
    itonamiBlueprintRequiredTechnologies: string, // :itonami.blueprint/required-technologies
    itonamiBlueprintOptionalTechnologies: string, // :itonami.blueprint/optional-technologies
    itonamiBlueprintStatus: string, // :itonami.blueprint/status
    itonamiBlueprintRobotics: boolean, // :itonami.blueprint/robotics
    itonamiBlueprintMaturity: string, // :itonami.blueprint/maturity
  },
});

// Source: kotoba.app.edn (namespace: kotoba.app)
export const objKotobaAppRecord = defineObject({
  apiName: "KotobaAppRecord",
  displayName: "KotobaApp Record",
  pluralDisplayName: "KotobaApp Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kotobaAppId: string, // :kotoba.app/id
    kotobaAppKind: string, // :kotoba.app/kind
    kotobaAppBundleCid: string, // :kotoba.app/bundle-cid
    kotobaAppEmbedUrl: string, // :kotoba.app/embed-url
    published: string, // :published
  },
});

// Source: hermes/profiles/iryo-taima-advocacy/itonami.edn (namespace: itonami)
export const objIryoTaimaAdvocacyItonamiRecord = defineObject({
  apiName: "IryoTaimaAdvocacyItonamiRecord",
  displayName: "IryoTaimaAdvocacyItonami Record",
  pluralDisplayName: "IryoTaimaAdvocacyItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    itonamiSchema: string, // :itonami/schema
    profileId: string, // :profile/id
    profileDescription: string, // :profile/description
    profileHermesCompatible: boolean, // :profile/hermes-compatible
    agentKind: string, // :agent/kind
    runtime: string, // :runtime
    placement: string, // :placement
    inference: string, // :inference
    state: string, // :state
    bundle: string, // :bundle
    ids: string, // :ids
    authority: string, // :authority
    capabilities: string, // :capabilities
    orgWorld: string, // :org/world
    invocation: string, // :invocation
    cron: boolean, // :cron?
  },
});

// Source: hermes/profiles/iryo-taima-advocacy/itonami.edn (namespace: :capabilities)
export const objIryoTaimaAdvocacyItonamiCapabilitiesItem = defineObject({
  apiName: "IryoTaimaAdvocacyItonamiCapabilitiesItem",
  displayName: "IryoTaimaAdvocacyItonami :capabilities Item",
  pluralDisplayName: "IryoTaimaAdvocacyItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
  },
});

// Source: hermes/profiles/iryo-taima-advocacy/yakuwari.edn (namespace: yakuwari)
export const objIryoTaimaAdvocacyYakuwariRecord = defineObject({
  apiName: "IryoTaimaAdvocacyYakuwariRecord",
  displayName: "IryoTaimaAdvocacyYakuwari Record",
  pluralDisplayName: "IryoTaimaAdvocacyYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariId: string, // :yakuwari/id
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: hermes/profiles/iryo-taima-advocacy/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
  displayName: "IryoTaimaAdvocacyYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "IryoTaimaAdvocacyYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/iryo-taima-advocacy/yakuwari.edn (namespace: :yakuwari/runners)
export const objIryoTaimaAdvocacyYakuwariYakuwariRunnersItem = defineObject({
  apiName: "IryoTaimaAdvocacyYakuwariYakuwariRunnersItem",
  displayName: "IryoTaimaAdvocacyYakuwari :yakuwari/runners Item",
  pluralDisplayName: "IryoTaimaAdvocacyYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: physics.edn (namespace: physics)
export const objPhysicsRecord = defineObject({
  apiName: "PhysicsRecord",
  displayName: "Physics Record",
  pluralDisplayName: "Physics Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    physicsSchema: string, // :physics/schema
    repo: string, // :repo
    cases: string, // :cases
  },
});

// Source: physics.edn (namespace: :cases)
export const objPhysicsCasesItem = defineObject({
  apiName: "PhysicsCasesItem",
  displayName: "Physics :cases Item",
  pluralDisplayName: "Physics :cases Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :id
    kind: string, // :kind
    procedure: string, // :procedure
    params: string, // :params
    sweep: string, // :sweep
    quantity: string, // :quantity
    limit: string, // :limit
    boundary: string, // :boundary
  },
});

// ── Directed Links (9) ─────────────────────────────────
export const link1 = defineLink({
  apiName: "artifact-to-blueprint-record-1",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsBlueprintRecord" } },
  toMany: { object: objBlueprintRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link2 = defineLink({
  apiName: "artifact-to-kotoba-app-record-2",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsKotobaAppRecord" } },
  toMany: { object: objKotobaAppRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link3 = defineLink({
  apiName: "artifact-to-iryo-taima-advocacy-itonami-record-3",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsIryoTaimaAdvocacyItonamiRecord" } },
  toMany: { object: objIryoTaimaAdvocacyItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link4 = defineLink({
  apiName: "artifact-to-iryo-taima-advocacy-itonami-capabilities-item-4",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsIryoTaimaAdvocacyItonamiCapabilitiesItem" } },
  toMany: { object: objIryoTaimaAdvocacyItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link5 = defineLink({
  apiName: "artifact-to-iryo-taima-advocacy-yakuwari-record-5",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsIryoTaimaAdvocacyYakuwariRecord" } },
  toMany: { object: objIryoTaimaAdvocacyYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link6 = defineLink({
  apiName: "artifact-to-iryo-taima-advocacy-yakuwari-yakuwari-capabilities-item-6",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link7 = defineLink({
  apiName: "artifact-to-iryo-taima-advocacy-yakuwari-yakuwari-runners-item-7",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsIryoTaimaAdvocacyYakuwariYakuwariRunnersItem" } },
  toMany: { object: objIryoTaimaAdvocacyYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link8 = defineLink({
  apiName: "artifact-to-physics-record-8",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPhysicsRecord" } },
  toMany: { object: objPhysicsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link9 = defineLink({
  apiName: "artifact-to-physics-cases-item-9",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsPhysicsCasesItem" } },
  toMany: { object: objPhysicsCasesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

// ── Typed OSDK Actions ─────────────────────────────────────────────
export const registerEdnArtifactIndex = defineCreateObjectAction({
  objectType: ednArtifactIndex,
  apiName: "register-edn-artifact-index",
  displayName: "Register EDN Artifact Index",
  primaryKeyOption: "userInput",
});
export const createBlueprintRecord = defineCreateObjectAction({
  objectType: objBlueprintRecord,
  apiName: "create-blueprint-record",
  displayName: "Create Blueprint Record",
  primaryKeyOption: "userInput",
});
export const modifyBlueprintRecord = defineModifyObjectAction({
  objectType: objBlueprintRecord,
  apiName: "modify-blueprint-record",
  displayName: "Modify Blueprint Record",
});
export const createKotobaAppRecord = defineCreateObjectAction({
  objectType: objKotobaAppRecord,
  apiName: "create-kotoba-app-record",
  displayName: "Create KotobaApp Record",
  primaryKeyOption: "userInput",
});
export const modifyKotobaAppRecord = defineModifyObjectAction({
  objectType: objKotobaAppRecord,
  apiName: "modify-kotoba-app-record",
  displayName: "Modify KotobaApp Record",
});
export const createIryoTaimaAdvocacyItonamiRecord = defineCreateObjectAction({
  objectType: objIryoTaimaAdvocacyItonamiRecord,
  apiName: "create-iryo-taima-advocacy-itonami-record",
  displayName: "Create IryoTaimaAdvocacyItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyIryoTaimaAdvocacyItonamiRecord = defineModifyObjectAction({
  objectType: objIryoTaimaAdvocacyItonamiRecord,
  apiName: "modify-iryo-taima-advocacy-itonami-record",
  displayName: "Modify IryoTaimaAdvocacyItonami Record",
});
export const createIryoTaimaAdvocacyItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objIryoTaimaAdvocacyItonamiCapabilitiesItem,
  apiName: "create-iryo-taima-advocacy-itonami-capabilities-item",
  displayName: "Create IryoTaimaAdvocacyItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyIryoTaimaAdvocacyItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objIryoTaimaAdvocacyItonamiCapabilitiesItem,
  apiName: "modify-iryo-taima-advocacy-itonami-capabilities-item",
  displayName: "Modify IryoTaimaAdvocacyItonami :capabilities Item",
});
export const createIryoTaimaAdvocacyYakuwariRecord = defineCreateObjectAction({
  objectType: objIryoTaimaAdvocacyYakuwariRecord,
  apiName: "create-iryo-taima-advocacy-yakuwari-record",
  displayName: "Create IryoTaimaAdvocacyYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyIryoTaimaAdvocacyYakuwariRecord = defineModifyObjectAction({
  objectType: objIryoTaimaAdvocacyYakuwariRecord,
  apiName: "modify-iryo-taima-advocacy-yakuwari-record",
  displayName: "Modify IryoTaimaAdvocacyYakuwari Record",
});
export const createIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem,
  apiName: "create-iryo-taima-advocacy-yakuwari-yakuwari-capabilities-item",
  displayName: "Create IryoTaimaAdvocacyYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-iryo-taima-advocacy-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify IryoTaimaAdvocacyYakuwari :yakuwari/capabilities Item",
});
export const createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objIryoTaimaAdvocacyYakuwariYakuwariRunnersItem,
  apiName: "create-iryo-taima-advocacy-yakuwari-yakuwari-runners-item",
  displayName: "Create IryoTaimaAdvocacyYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objIryoTaimaAdvocacyYakuwariYakuwariRunnersItem,
  apiName: "modify-iryo-taima-advocacy-yakuwari-yakuwari-runners-item",
  displayName: "Modify IryoTaimaAdvocacyYakuwari :yakuwari/runners Item",
});
export const createPhysicsRecord = defineCreateObjectAction({
  objectType: objPhysicsRecord,
  apiName: "create-physics-record",
  displayName: "Create Physics Record",
  primaryKeyOption: "userInput",
});
export const modifyPhysicsRecord = defineModifyObjectAction({
  objectType: objPhysicsRecord,
  apiName: "modify-physics-record",
  displayName: "Modify Physics Record",
});
export const createPhysicsCasesItem = defineCreateObjectAction({
  objectType: objPhysicsCasesItem,
  apiName: "create-physics-cases-item",
  displayName: "Create Physics :cases Item",
  primaryKeyOption: "userInput",
});
export const modifyPhysicsCasesItem = defineModifyObjectAction({
  objectType: objPhysicsCasesItem,
  apiName: "modify-physics-cases-item",
  displayName: "Modify Physics :cases Item",
});

// ── Governance & Policy Decision Ledger (ADR-2608130100 / ADR-0093) ───
export const objGovernanceDecisionReceipt = defineObject({
  apiName: "GovernanceDecisionReceipt",
  displayName: "Governance Decision Receipt",
  pluralDisplayName: "Governance Decision Receipts",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "decision",
  properties: {
    receiptId: string,
    artifactId: string,
    profileId: string,
    actorKind: string,
    capability: string,
    decision: string,
    egressPermitted: boolean,
    credentialCardRef: string,
    policyRef: string,
    recordedAt: string,
  },
});

export const link10 = defineLink({
  apiName: "artifact-to-governance-decision-receipt-10",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsGovernanceDecisionReceipt" } },
  toMany: { object: objGovernanceDecisionReceipt, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

export const recordGovernanceDecisionReceipt = defineCreateObjectAction({
  objectType: objGovernanceDecisionReceipt,
  apiName: "record-governance-decision-receipt",
  displayName: "Record Governance Decision Receipt",
  primaryKeyOption: "userInput",
});
