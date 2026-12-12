// In-process Palantir Foundry v2 OSDK runtime for
// cloud-itonami/app-itonami-cloud-itonami-isic-9499.
// Seeds all 5 canonical .osdk.mts data modules and enforces fail-closed governance:
//   - Green-Cross Security (ADR-2608130100): egressPermitted strictly false by default,
//     denied hosts (openrouter.ai) and blocked yakuwari capabilities cannot be escalated
//   - Credential Cards (ADR-0093): credcard:<ref> only, raw secrets/seeds/tokens refused
//   - VALIDATE_ONLY -> VALIDATE_AND_EXECUTE execution mode discipline
//   - Loopback-only endpoint enforcement and strict port 8788 non-interference
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createClient, type Client } from "@osdk/client";
import { OntologyIrToFullMetadataConverter } from "@osdk/generator-converters.ontologyir";
import {
  ONTOLOGY_API_NAME,
  ONTOLOGY_DESCRIPTION,
  ONTOLOGY_DISPLAY_NAME,
  ONTOLOGY_RID,
} from "./generate-sdk.mts";
import { GENERATED_MODULE_PATHS } from "./index.mts";

type OntologyIr = Parameters<typeof OntologyIrToFullMetadataConverter.getFullMetadataFromIr>[0];
type FullMetadata = ReturnType<typeof OntologyIrToFullMetadataConverter.getFullMetadataFromIr>;

export const DEFAULT_LOOPBACK_BASE_URL = "http://127.0.0.1:18999";
export const RESERVED_YATAVERSE_PORT = "8788";

export const VALID_ACTOR_KINDS = new Set([
  "MembershipGovernanceGovernor",
  "IryoTaimaAdvocacyWorker",
  "HumanReviewer",
]);

export const VALID_DECISIONS = new Set([
  "autonomous",
  "approval-required",
  "blocked",
  "approved",
  "rejected",
  "deferred",
]);

export const BLOCKED_YAKUWARI_CAPABILITIES = new Set([
  "reply_aozora",
  "post_other_networks",
  "create_account",
  "use_signing_identity",
  "export_private_keys",
  "modify_source",
  "handle_personal_health_data",
]);

export const DENIED_INFERENCE_HOSTS = new Set(["openrouter.ai"]);

const LOOPBACK_HOSTS = new Set(["127.0.0.1", "localhost", "::1", "[::1]"]);
const CREDENTIAL_CARD_REF_RE = /^credcard:[a-z0-9][a-z0-9._:/-]{2,127}$/;
const RAW_SECRET_PATTERNS: readonly RegExp[] = [
  /\bsk-[A-Za-z0-9_-]{8,}/,
  /\bghp_[A-Za-z0-9]{12,}/,
  /\bgithub_pat_[A-Za-z0-9_]{12,}/,
  /\bglpat-[A-Za-z0-9_-]{8,}/,
  /\blin_api_[A-Za-z0-9]{8,}/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bBearer\s+[A-Za-z0-9._-]{8,}/i,
  /BEGIN\s+(?:RSA\s+|EC\s+|OPENSSH\s+)?PRIVATE\s+KEY/i,
  /(?:password|secret|token|api[_-]?key|seed_b64url)\s*[:=]/i,
];

export interface RecordedOsdkRequest {
  method: string;
  pathname: string;
  body?: Record<string, unknown>;
}

export interface ValidationFailure {
  code: string;
  parameter?: string;
  message: string;
}

export interface SeedStats {
  artifactCount: number;
  blueprintCount: number;
  kotobaAppCount: number;
  itonamiProfileCount: number;
  itonamiCapabilityCount: number;
  yakuwariRecordCount: number;
  yakuwariCapabilityCount: number;
  yakuwariRunnerCount: number;
  physicsRecordCount: number;
  physicsCaseCount: number;
}

export interface RuntimeStore {
  objects: Record<string, Map<string, Record<string, unknown>>>;
}

export interface Isic9499RuntimeOptions {
  repoRoot?: string;
  baseUrl?: string;
}

export interface Isic9499Runtime {
  client: Client;
  baseUrl: string;
  store: RuntimeStore;
  requests: RecordedOsdkRequest[];
  seedStats: SeedStats;
  metadata: FullMetadata;
}

interface SeedDataModule {
  SOURCE_METADATA: {
    repoId: string;
    relativePath: string;
    sourceSha256: string;
    schemaKind: string;
    dualMaintenanceMode: string;
  };
  OSDK_SEED_RECORDS: ReadonlyArray<{
    objectApiName: string;
    record: Record<string, unknown>;
  }>;
}

const osdkDir = import.meta.dirname;
const defaultRepoRoot = resolve(osdkDir, "..");

export function normalizeCapabilityName(raw: string): string {
  const trimmed = raw.trim();
  return trimmed.startsWith(":") ? trimmed.slice(1) : trimmed;
}

export function isRawSecretMaterial(value: string): boolean {
  return RAW_SECRET_PATTERNS.some((pattern) => pattern.test(value));
}

export function isValidCredentialCardRef(value: unknown): value is string {
  return (
    typeof value === "string" &&
    CREDENTIAL_CARD_REF_RE.test(value) &&
    !isRawSecretMaterial(value)
  );
}

export function assertSafeLoopbackBaseUrl(rawUrl: string): string {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(`Invalid OSDK runtime baseUrl: ${JSON.stringify(rawUrl)}`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`OSDK runtime baseUrl must use http/https, got ${parsed.protocol}`);
  }
  if (!LOOPBACK_HOSTS.has(parsed.hostname)) {
    throw new Error(
      `Green-Cross Security (ADR-2608130100) loopback-only enforcement refused non-loopback host ${JSON.stringify(parsed.hostname)}`,
    );
  }
  if (parsed.port === RESERVED_YATAVERSE_PORT) {
    throw new Error(
      `Port ${RESERVED_YATAVERSE_PORT} is reserved for Yataverse OSDK and must never be targeted`,
    );
  }
  return parsed.origin;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function scanParamsForRawSecrets(params: Record<string, unknown>): ValidationFailure[] {
  const failures: ValidationFailure[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" && isRawSecretMaterial(value)) {
      failures.push({
        code: "credential-card-raw-secret-refused",
        parameter: key,
        message: `Credential Cards (ADR-0093) forbid raw secret material in parameter ${JSON.stringify(key)}`,
      });
    }
  }
  return failures;
}

function makeValidationResponse(failures: readonly ValidationFailure[]) {
  if (failures.length === 0) {
    return {
      result: "VALID",
      submissionCriteria: [],
      parameters: {},
    };
  }
  const parameters: Record<string, unknown> = {};
  for (const failure of failures) {
    if (failure.parameter) {
      parameters[failure.parameter] = {
        result: "INVALID",
        evaluatedConstraints: [],
        required: true,
      };
    }
  }
  return {
    result: "INVALID",
    submissionCriteria: failures.map((failure) => ({
      configuredFailureMessage: `[${failure.code}] ${failure.message}`,
      result: "INVALID",
    })),
    parameters,
  };
}

function makeObjectRecord(
  apiName: string,
  primaryKey: string,
  title: string,
  props: Record<string, unknown>,
): Record<string, unknown> {
  return {
    __apiName: apiName,
    __primaryKey: primaryKey,
    __title: title,
    ...props,
  };
}

async function loadSeedData(repoRoot: string): Promise<{
  store: RuntimeStore;
  seedStats: SeedStats;
}> {
  const store: RuntimeStore = {
    objects: {
      EdnArtifactIndex: new Map(),
      BlueprintRecord: new Map(),
      KotobaAppRecord: new Map(),
      IryoTaimaAdvocacyItonamiRecord: new Map(),
      IryoTaimaAdvocacyItonamiCapabilitiesItem: new Map(),
      IryoTaimaAdvocacyYakuwariRecord: new Map(),
      IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem: new Map(),
      IryoTaimaAdvocacyYakuwariYakuwariRunnersItem: new Map(),
      PhysicsRecord: new Map(),
      PhysicsCasesItem: new Map(),
      GovernanceDecisionReceipt: new Map(),
    },
  };

  for (const relModulePath of GENERATED_MODULE_PATHS) {
    const absPath = join(repoRoot, "osdk", relModulePath);
    const mod = (await import(pathToFileURL(absPath).href)) as SeedDataModule;
    const meta = mod.SOURCE_METADATA;
    const firstRecord = mod.OSDK_SEED_RECORDS[0]?.record;
    const artifactId =
      asString(firstRecord?.artifactId) || `${meta.repoId}::${meta.relativePath}`;

    store.objects.EdnArtifactIndex.set(
      artifactId,
      makeObjectRecord("EdnArtifactIndex", artifactId, meta.relativePath, {
        artifactId,
        repoId: meta.repoId,
        relativePath: meta.relativePath,
        sourceSha256: meta.sourceSha256,
        schemaKind: meta.schemaKind,
        dualMaintenanceMode: meta.dualMaintenanceMode,
      }),
    );

    for (const entry of mod.OSDK_SEED_RECORDS) {
      const bucket = store.objects[entry.objectApiName];
      if (!bucket) continue;
      const pk = asString(entry.record.recordId);
      if (!pk) continue;
      const title = asString(entry.record.title) || pk;
      bucket.set(pk, makeObjectRecord(entry.objectApiName, pk, title, entry.record));
    }
  }

  const seedStats: SeedStats = {
    artifactCount: store.objects.EdnArtifactIndex.size,
    blueprintCount: store.objects.BlueprintRecord.size,
    kotobaAppCount: store.objects.KotobaAppRecord.size,
    itonamiProfileCount: store.objects.IryoTaimaAdvocacyItonamiRecord.size,
    itonamiCapabilityCount: store.objects.IryoTaimaAdvocacyItonamiCapabilitiesItem.size,
    yakuwariRecordCount: store.objects.IryoTaimaAdvocacyYakuwariRecord.size,
    yakuwariCapabilityCount: store.objects.IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.size,
    yakuwariRunnerCount: store.objects.IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.size,
    physicsRecordCount: store.objects.PhysicsRecord.size,
    physicsCaseCount: store.objects.PhysicsCasesItem.size,
  };

  return { store, seedStats };
}

const GENERIC_CREATE_ACTION_TARGETS: Record<
  string,
  { objectType: string; pkField: string; titleField: string }
> = {
  "register-edn-artifact-index": {
    objectType: "EdnArtifactIndex",
    pkField: "artifactId",
    titleField: "relativePath",
  },
  "create-blueprint-record": {
    objectType: "BlueprintRecord",
    pkField: "recordId",
    titleField: "title",
  },
  "create-kotoba-app-record": {
    objectType: "KotobaAppRecord",
    pkField: "recordId",
    titleField: "title",
  },
  "create-iryo-taima-advocacy-itonami-record": {
    objectType: "IryoTaimaAdvocacyItonamiRecord",
    pkField: "recordId",
    titleField: "title",
  },
  "create-iryo-taima-advocacy-itonami-capabilities-item": {
    objectType: "IryoTaimaAdvocacyItonamiCapabilitiesItem",
    pkField: "recordId",
    titleField: "title",
  },
  "create-iryo-taima-advocacy-yakuwari-record": {
    objectType: "IryoTaimaAdvocacyYakuwariRecord",
    pkField: "recordId",
    titleField: "title",
  },
  "create-iryo-taima-advocacy-yakuwari-yakuwari-capabilities-item": {
    objectType: "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
    pkField: "recordId",
    titleField: "title",
  },
  "create-iryo-taima-advocacy-yakuwari-yakuwari-runners-item": {
    objectType: "IryoTaimaAdvocacyYakuwariYakuwariRunnersItem",
    pkField: "recordId",
    titleField: "title",
  },
  "create-physics-record": {
    objectType: "PhysicsRecord",
    pkField: "recordId",
    titleField: "title",
  },
  "create-physics-cases-item": {
    objectType: "PhysicsCasesItem",
    pkField: "recordId",
    titleField: "title",
  },
};

const GENERIC_MODIFY_ACTION_TARGETS: Record<string, string> = {
  "modify-blueprint-record": "BlueprintRecord",
  "modify-kotoba-app-record": "KotobaAppRecord",
  "modify-iryo-taima-advocacy-itonami-record": "IryoTaimaAdvocacyItonamiRecord",
  "modify-iryo-taima-advocacy-itonami-capabilities-item":
    "IryoTaimaAdvocacyItonamiCapabilitiesItem",
  "modify-iryo-taima-advocacy-yakuwari-record": "IryoTaimaAdvocacyYakuwariRecord",
  "modify-iryo-taima-advocacy-yakuwari-yakuwari-capabilities-item":
    "IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem",
  "modify-iryo-taima-advocacy-yakuwari-yakuwari-runners-item":
    "IryoTaimaAdvocacyYakuwariYakuwariRunnersItem",
  "modify-physics-record": "PhysicsRecord",
  "modify-physics-cases-item": "PhysicsCasesItem",
};

function validateCapabilityGovernance(params: Record<string, unknown>): ValidationFailure[] {
  const failures: ValidationFailure[] = [];
  const cap = normalizeCapabilityName(asString(params.capability));
  const decision = normalizeCapabilityName(asString(params.decision));
  if (cap && BLOCKED_YAKUWARI_CAPABILITIES.has(cap) && decision && decision !== "blocked") {
    failures.push({
      code: "yakuwari-blocked-capability-escalation-refused",
      parameter: "decision",
      message: `Capability ${JSON.stringify(cap)} is fail-closed blocked in yakuwari.edn and cannot be set to ${JSON.stringify(decision)}`,
    });
  }
  const inference = asString(params.inference).toLowerCase();
  for (const denied of DENIED_INFERENCE_HOSTS) {
    if (inference.includes(denied) && !inference.includes("deny-hosts")) {
      failures.push({
        code: "green-cross-denied-host-refused",
        parameter: "inference",
        message: `Green-Cross Security (ADR-2608130100) denies unreviewed host ${JSON.stringify(denied)}`,
      });
    }
  }
  return failures;
}

function validateAndApplyAction(
  actionApiName: string,
  params: Record<string, unknown>,
  mode: string,
  store: RuntimeStore,
): {
  validation: ReturnType<typeof makeValidationResponse>;
  edits?: {
    type: "edits";
    edits: Array<Record<string, unknown>>;
    addedObjectCount: number;
    modifiedObjectsCount: number;
    deletedObjectsCount: number;
    addedLinksCount: number;
    deletedLinksCount: number;
  };
} {
  const failures: ValidationFailure[] = [...scanParamsForRawSecrets(params)];
  let mutation:
    | (() => { objectType: string; primaryKey: string; editType: "addObject" | "modifyObject" })
    | null = null;

  if (actionApiName === "record-governance-decision-receipt") {
    const receiptId = asString(params.receiptId).trim();
    const artifactId = asString(params.artifactId).trim();
    const profileId = asString(params.profileId).trim();
    const actorKind = asString(params.actorKind).trim();
    const capability = normalizeCapabilityName(asString(params.capability));
    const decision = normalizeCapabilityName(asString(params.decision));
    const credentialCardRef = params.credentialCardRef;
    const policyRef = asString(params.policyRef).trim();
    const recordedAt = asString(params.recordedAt).trim();

    if (!receiptId) {
      failures.push({
        code: "receipt-id-required",
        parameter: "receiptId",
        message: "receiptId is required",
      });
    }
    if (!artifactId || !store.objects.EdnArtifactIndex.has(artifactId)) {
      failures.push({
        code: "artifact-not-found",
        parameter: "artifactId",
        message: `Referenced EdnArtifactIndex ${JSON.stringify(artifactId)} does not exist`,
      });
    }
    if (!profileId) {
      failures.push({
        code: "profile-id-required",
        parameter: "profileId",
        message: "profileId is required",
      });
    }
    if (!VALID_ACTOR_KINDS.has(actorKind)) {
      failures.push({
        code: "invalid-actor-kind",
        parameter: "actorKind",
        message: `actorKind must be one of ${[...VALID_ACTOR_KINDS].join(", ")}`,
      });
    }
    if (!capability) {
      failures.push({
        code: "capability-required",
        parameter: "capability",
        message: "capability is required",
      });
    }
    if (!VALID_DECISIONS.has(decision)) {
      failures.push({
        code: "invalid-decision",
        parameter: "decision",
        message: `decision must be one of ${[...VALID_DECISIONS].join(", ")}`,
      });
    }
    if (params.egressPermitted !== false) {
      failures.push({
        code: "green-cross-egress-refused",
        parameter: "egressPermitted",
        message:
          "Green-Cross Security (ADR-2608130100) requires egressPermitted=false by default",
      });
    }
    if (!isValidCredentialCardRef(credentialCardRef)) {
      failures.push({
        code: "credential-card-ref-invalid",
        parameter: "credentialCardRef",
        message:
          "Credential Cards (ADR-0093) require a credcard:<ref> identifier; raw secrets, tokens, or keys are forbidden",
      });
    }
    if (!policyRef) {
      failures.push({
        code: "policy-ref-required",
        parameter: "policyRef",
        message: "policyRef is required",
      });
    }
    if (!recordedAt) {
      failures.push({
        code: "recorded-at-required",
        parameter: "recordedAt",
        message: "recordedAt ISO-8601 timestamp is required",
      });
    }
    failures.push(...validateCapabilityGovernance({ capability, decision }));

    if (failures.length === 0) {
      mutation = () => {
        store.objects.GovernanceDecisionReceipt.set(
          receiptId,
          makeObjectRecord("GovernanceDecisionReceipt", receiptId, decision, {
            receiptId,
            artifactId,
            profileId,
            actorKind,
            capability,
            decision,
            egressPermitted: false,
            credentialCardRef: asString(credentialCardRef).trim(),
            policyRef,
            recordedAt,
          }),
        );
        return {
          objectType: "GovernanceDecisionReceipt",
          primaryKey: receiptId,
          editType: "addObject",
        };
      };
    }
  } else if (actionApiName in GENERIC_CREATE_ACTION_TARGETS) {
    const target = GENERIC_CREATE_ACTION_TARGETS[actionApiName];
    const pk = asString(params[target.pkField]).trim();
    if (!pk) {
      failures.push({
        code: "primary-key-required",
        parameter: target.pkField,
        message: `${target.pkField} is required`,
      });
    }
    failures.push(...validateCapabilityGovernance(params));
    if (failures.length === 0) {
      mutation = () => {
        const title = asString(params[target.titleField]).trim() || pk;
        store.objects[target.objectType].set(
          pk,
          makeObjectRecord(target.objectType, pk, title, { ...params }),
        );
        return { objectType: target.objectType, primaryKey: pk, editType: "addObject" };
      };
    }
  } else if (actionApiName in GENERIC_MODIFY_ACTION_TARGETS) {
    const objectType = GENERIC_MODIFY_ACTION_TARGETS[actionApiName];
    const pk = asString(params[objectType] ?? params.recordId).trim();
    const existing = store.objects[objectType]?.get(pk);
    if (!existing) {
      failures.push({
        code: "object-not-found",
        parameter: objectType,
        message: `${objectType} ${JSON.stringify(pk)} does not exist`,
      });
    }
    failures.push(...validateCapabilityGovernance({ ...existing, ...params }));
    if (failures.length === 0 && existing) {
      mutation = () => {
        const updated = {
          ...existing,
          ...Object.fromEntries(
            Object.entries(params).filter(([k, v]) => k !== objectType && v !== undefined),
          ),
          __apiName: objectType,
          __primaryKey: pk,
          __title: asString(params.title) || asString(existing.__title) || pk,
        };
        store.objects[objectType].set(pk, updated);
        return { objectType, primaryKey: pk, editType: "modifyObject" };
      };
    }
  } else {
    failures.push({
      code: "unknown-action",
      message: `Unhandled action ${actionApiName}`,
    });
  }

  const validation = makeValidationResponse(failures);
  if (failures.length > 0 || mode === "VALIDATE_ONLY" || !mutation) {
    return { validation };
  }

  const applied = mutation();
  return {
    validation,
    edits: {
      type: "edits",
      edits: [
        {
          type: applied.editType,
          primaryKey: applied.primaryKey,
          objectType: applied.objectType,
        },
      ],
      addedObjectCount: applied.editType === "addObject" ? 1 : 0,
      modifiedObjectsCount: applied.editType === "modifyObject" ? 1 : 0,
      deletedObjectsCount: 0,
      addedLinksCount: 0,
      deletedLinksCount: 0,
    },
  };
}

export async function createIsic9499Runtime(
  options: Isic9499RuntimeOptions = {},
): Promise<Isic9499Runtime> {
  const repoRoot = options.repoRoot ?? defaultRepoRoot;
  const baseUrl = assertSafeLoopbackBaseUrl(options.baseUrl ?? DEFAULT_LOOPBACK_BASE_URL);
  const { store, seedStats } = await loadSeedData(repoRoot);

  const rawOntology = await readFile(join(repoRoot, "osdk/ontology.json"), "utf8");
  const { ontology } = JSON.parse(rawOntology) as { ontology: OntologyIr };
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

  const requests: RecordedOsdkRequest[] = [];
  const json = (data: unknown, status = 200): Response =>
    new Response(JSON.stringify(data), {
      status,
      headers: { "content-type": "application/json" },
    });

  const fetchImpl: typeof fetch = async (input, init) => {
    const reqUrl = input instanceof Request ? input.url : String(input);
    const parsed = new URL(reqUrl);
    assertSafeLoopbackBaseUrl(parsed.origin);

    const pathname = parsed.pathname;
    const method = (input instanceof Request ? input.method : init?.method ?? "GET").toUpperCase();

    let rawBody = "";
    if (input instanceof Request) {
      rawBody = await input.clone().text();
    } else if (typeof init?.body === "string") {
      rawBody = init.body;
    }
    const body = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : undefined;
    requests.push({ method, pathname, body });

    if (method === "GET" && pathname === "/api/v2/ontologies") {
      return json({
        data: [
          {
            apiName: ONTOLOGY_API_NAME,
            rid: ONTOLOGY_RID,
            displayName: ONTOLOGY_DISPLAY_NAME,
          },
        ],
      });
    }

    const objectTypePrefix = `/api/v2/ontologies/${ONTOLOGY_RID}/objectTypes/`;
    if (
      method === "GET" &&
      pathname.startsWith(objectTypePrefix) &&
      pathname.endsWith("/fullMetadata")
    ) {
      const apiName = pathname.slice(objectTypePrefix.length, -"/fullMetadata".length);
      const objMeta = metadata.objectTypes[apiName];
      if (!objMeta) {
        return json({ errorCode: "NOT_FOUND", errorName: "ObjectTypeNotFound", apiName }, 404);
      }
      return json(objMeta);
    }

    const actionTypePrefix = `/api/v2/ontologies/${ONTOLOGY_RID}/actionTypes/`;
    if (method === "GET" && pathname.startsWith(actionTypePrefix)) {
      const actionApiName = pathname.slice(actionTypePrefix.length);
      const actMeta = Object.values(metadata.actionTypes).find(
        (entry) => entry.apiName === actionApiName,
      );
      if (!actMeta) {
        return json(
          { errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound", actionApiName },
          404,
        );
      }
      return json(actMeta);
    }

    const actionApplyPrefix = `/api/v2/ontologies/${ONTOLOGY_RID}/actions/`;
    if (
      method === "POST" &&
      pathname.startsWith(actionApplyPrefix) &&
      pathname.endsWith("/apply")
    ) {
      const actionApiName = pathname.slice(actionApplyPrefix.length, -"/apply".length);
      const actionOptions = (body?.options ?? {}) as { mode?: string };
      const params = (body?.parameters ?? {}) as Record<string, unknown>;
      const mode = actionOptions.mode ?? "VALIDATE_AND_EXECUTE";
      return json(validateAndApplyAction(actionApiName, params, mode, store));
    }

    if (
      method === "POST" &&
      pathname === `/api/v2/ontologies/${ONTOLOGY_RID}/objectSets/loadObjects`
    ) {
      const objectSet = (body?.objectSet ?? {}) as {
        type?: string;
        objectType?: string;
        objectSet?: { objectType?: string };
        where?: { type?: string; field?: string; value?: unknown };
      };
      const objectType = objectSet.objectType ?? objectSet.objectSet?.objectType ?? "";
      const bucket = store.objects[objectType];
      let rows = bucket ? [...bucket.values()] : [];
      if (objectSet.where?.type === "eq" && objectSet.where.field) {
        const field = objectSet.where.field;
        const expected = objectSet.where.value;
        rows = rows.filter((row) => row[field] === expected);
      }
      return json({
        data: rows,
        nextPageToken: undefined,
        totalCount: String(rows.length),
      });
    }

    return json({ errorCode: "NOT_FOUND", errorName: "UnhandledFoundryRoute", pathname }, 404);
  };

  const client = createClient(
    baseUrl,
    ONTOLOGY_RID,
    async () => "in-process-osdk-token",
    undefined,
    fetchImpl,
  );

  return { client, baseUrl, store, requests, seedStats, metadata };
}
