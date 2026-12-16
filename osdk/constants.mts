export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9499" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-949-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.membershiporggovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9499" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other Membership Organization Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9499 membership-organization governance covering member enrollment, tax-exempt regulatory assessment, risk screening, and public-position publication." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "membershipOrgGovernanceToRepositoryAnchor",
    "fromObject": "MemberEnrollmentRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "membershipOrgGovernanceToCanonicalParent",
    "fromObject": "MemberEnrollmentRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 13 as const;
export const SDK_PACKAGE_NAME = "@itonami/membership-org-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberEnrollmentRecord": "enrollmentId",
  "TaxExemptAssessment": "assessmentId",
  "RiskScreeningResult": "screeningId",
  "PublicPositionPublication": "publicationId",
  "GovernanceAuditEntry": "auditEntryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-member-enrollment": {
    "objectType": "MemberEnrollmentRecord",
    "primaryKey": "enrollmentId"
  },
  "conduct-tax-exempt-assessment": {
    "objectType": "TaxExemptAssessment",
    "primaryKey": "assessmentId"
  },
  "perform-risk-screening": {
    "objectType": "RiskScreeningResult",
    "primaryKey": "screeningId"
  },
  "publish-public-position": {
    "objectType": "PublicPositionPublication",
    "primaryKey": "publicationId"
  },
  "record-governance-audit": {
    "objectType": "GovernanceAuditEntry",
    "primaryKey": "auditEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
