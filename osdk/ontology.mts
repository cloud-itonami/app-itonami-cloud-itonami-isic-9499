import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMemberEnrollmentRecord = defineObject({
  apiName: "MemberEnrollmentRecord",
  displayName: "Member Enrollment Record",
  pluralDisplayName: "Member Enrollment Records",
  description: "Tracks individual or organizational membership applications and their lifecycle within the membership organization.",
  primaryKeyPropertyApiName: "enrollmentId",
  titlePropertyApiName: "enrollmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    enrollmentId: str(),
    memberName: str(),
    memberType: str(),
    jurisdictionCode: str(),
    enrollmentDate: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxExemptAssessment = defineObject({
  apiName: "TaxExemptAssessment",
  displayName: "Tax-Exempt Status Assessment",
  pluralDisplayName: "Tax-Exempt Status Assessments",
  description: "Per-jurisdiction regulatory assessment of tax-exempt status eligibility and political-activity restriction compliance.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    jurisdictionCode: str(),
    exemptStatusDetermination: str(),
    politicalRestrictionLevel: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    enrollmentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskScreeningResult = defineObject({
  apiName: "RiskScreeningResult",
  displayName: "Risk Screening Result",
  pluralDisplayName: "Risk Screening Results",
  description: "Tax-exempt-status risk screening outcome for a member or prospective member.",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    riskCategory: str(),
    riskScore: dbl(),
    screeningDate: ts(),
    requiresRemediation: bool(),
    reviewerId: str(),
    assessmentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicPositionPublication = defineObject({
  apiName: "PublicPositionPublication",
  displayName: "Public Position Publication",
  pluralDisplayName: "Public Position Publications",
  description: "Published public positions and statements issued by the membership organization.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    positionTitle: str(),
    positionContent: str(),
    publicationDate: ts(),
    isApproved: bool(),
    visibilityScope: str(),
    screeningId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceAuditEntry = defineObject({
  apiName: "GovernanceAuditEntry",
  displayName: "Governance Audit Entry",
  pluralDisplayName: "Governance Audit Entrys",
  description: "Immutable audit-ledger entry recording governance actions and decisions.",
  primaryKeyPropertyApiName: "auditEntryId",
  titlePropertyApiName: "auditEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditEntryId: str(),
    actionType: str(),
    actorId: str(),
    timestamp: ts(),
    outcomeStatus: str(),
    evidenceHash: str(),
    publicationId: str(),
    enrollmentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberEnrollmentHasAssessment = defineLink({
  apiName: "memberEnrollmentHasAssessment",
  one: {
    object: objMemberEnrollmentRecord,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxExemptAssessment,
    metadata: {
      apiName: "enrollmentRecord",
      displayName: "enrollmentRecord",
      pluralDisplayName: "enrollmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "enrollmentId",
});

export const linkAssessmentTriggersScreening = defineLink({
  apiName: "assessmentTriggersScreening",
  one: {
    object: objTaxExemptAssessment,
    metadata: {
      apiName: "screeningResults",
      displayName: "screeningResults",
      pluralDisplayName: "screeningResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskScreeningResult,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkScreeningInformsPublication = defineLink({
  apiName: "screeningInformsPublication",
  one: {
    object: objRiskScreeningResult,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicPositionPublication,
    metadata: {
      apiName: "screeningResult",
      displayName: "screeningResult",
      pluralDisplayName: "screeningResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "screeningId",
});

export const linkPublicationAuditedBy = defineLink({
  apiName: "publicationAuditedBy",
  one: {
    object: objPublicPositionPublication,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceAuditEntry,
    metadata: {
      apiName: "publication",
      displayName: "publication",
      pluralDisplayName: "publication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "publicationId",
});

export const linkEnrollmentAuditedBy = defineLink({
  apiName: "enrollmentAuditedBy",
  one: {
    object: objMemberEnrollmentRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceAuditEntry,
    metadata: {
      apiName: "enrollmentRecord",
      displayName: "enrollmentRecord",
      pluralDisplayName: "enrollmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "enrollmentId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "membershipOrgGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "membershipOrgGovernanceGovernedRecords",
      displayName: "membershipOrgGovernanceGovernedRecords",
      pluralDisplayName: "membershipOrgGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollmentRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "membershipOrgGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "membershipOrgGovernanceDomainItems",
      displayName: "membershipOrgGovernanceDomainItems",
      pluralDisplayName: "membershipOrgGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollmentRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitMemberEnrollment = defineCreateObjectAction({
  objectType: objMemberEnrollmentRecord,
  apiName: "submit-member-enrollment",
  displayName: "Submit Member Enrollment",
  description: "Creates a new member enrollment record and initiates the intake workflow.",
  status: "active",
  parameterConfiguration: {
    enrollmentId: reqStr(),
    memberName: reqStr(),
    memberType: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductTaxExemptAssessment = defineCreateObjectAction({
  objectType: objTaxExemptAssessment,
  apiName: "conduct-tax-exempt-assessment",
  displayName: "Conduct Tax-Exempt Assessment",
  description: "Initiates a per-jurisdiction tax-exempt status and political-activity restriction assessment.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    exemptStatusDetermination: reqStr(),
    politicalRestrictionLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformRiskScreening = defineCreateObjectAction({
  objectType: objRiskScreeningResult,
  apiName: "perform-risk-screening",
  displayName: "Perform Risk Screening",
  description: "Executes tax-exempt-status risk screening for a member or prospective member.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    riskCategory: reqStr(),
    riskScore: reqDbl(),
    screeningDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishPublicPosition = defineCreateObjectAction({
  objectType: objPublicPositionPublication,
  apiName: "publish-public-position",
  displayName: "Publish Public Position",
  description: "Publishes a governance-approved public position statement.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    positionTitle: reqStr(),
    positionContent: reqStr(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceAudit = defineCreateObjectAction({
  objectType: objGovernanceAuditEntry,
  apiName: "record-governance-audit",
  displayName: "Record Governance Audit",
  description: "Appends an immutable audit-ledger entry for a governance action.",
  status: "active",
  parameterConfiguration: {
    auditEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
