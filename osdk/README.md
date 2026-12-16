<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isic-9499 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-949-v1`
- **Display Name**: Other Membership Organization Governance
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `membershipOrgGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `membershipOrgGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 13 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `MemberEnrollmentRecord` (PK: `enrollmentId`) — Tracks individual or organizational membership applications and their lifecycle within the membership organization.
- `TaxExemptAssessment` (PK: `assessmentId`) — Per-jurisdiction regulatory assessment of tax-exempt status eligibility and political-activity restriction compliance.
- `RiskScreeningResult` (PK: `screeningId`) — Tax-exempt-status risk screening outcome for a member or prospective member.
- `PublicPositionPublication` (PK: `publicationId`) — Published public positions and statements issued by the membership organization.
- `GovernanceAuditEntry` (PK: `auditEntryId`) — Immutable audit-ledger entry recording governance actions and decisions.
