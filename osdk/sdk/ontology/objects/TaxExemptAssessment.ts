import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemberEnrollmentRecord } from './MemberEnrollmentRecord.js';
import type { RiskScreeningResult } from './RiskScreeningResult.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TaxExemptAssessment {
  export type PropertyKeys =
    | 'assessmentDate'
    | 'assessmentId'
    | 'canonicalTargetId'
    | 'complianceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'enrollmentId'
    | 'executionMode'
    | 'exemptStatusDetermination'
    | 'governanceStatus'
    | 'jurisdictionCode'
    | 'ontologyVerificationState'
    | 'politicalRestrictionLevel'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly enrollmentRecord: $SingleLinkAccessor<MemberEnrollmentRecord>;
    readonly screeningResults: RiskScreeningResult.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentDate'
     */
    readonly assessmentDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceScore'
     */
    readonly complianceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnrollmentId'
     */
    readonly enrollmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExemptStatusDetermination'
     */
    readonly exemptStatusDetermination: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PoliticalRestrictionLevel'
     */
    readonly politicalRestrictionLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TaxExemptAssessment, TaxExemptAssessment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxExemptAssessment.Props = keyof TaxExemptAssessment.Props,
  > = $Osdk.Instance<TaxExemptAssessment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxExemptAssessment.Props = keyof TaxExemptAssessment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaxExemptAssessment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaxExemptAssessment';
  primaryKeyApiName: 'assessmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaxExemptAssessment.ObjectSet;
    props: TaxExemptAssessment.Props;
    linksType: TaxExemptAssessment.Links;
    strictProps: TaxExemptAssessment.StrictProps;
    requiredProps: 'assessmentId';
    apiName: 'TaxExemptAssessment';
    description: 'Per-jurisdiction regulatory assessment of tax-exempt status eligibility and political-activity restriction compliance.';
    displayName: 'Tax-Exempt Status Assessment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      enrollmentRecord: $ObjectMetadata.Link<MemberEnrollmentRecord, false>;
      screeningResults: $ObjectMetadata.Link<RiskScreeningResult, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assessmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentDate'
       */
      assessmentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceScore'
       */
      complianceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnrollmentId'
       */
      enrollmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExemptStatusDetermination'
       */
      exemptStatusDetermination: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PoliticalRestrictionLevel'
       */
      politicalRestrictionLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TaxExemptAssessment';
    status: 'ACTIVE';
    titleProperty: 'assessmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaxExemptAssessment = {
  type: 'object',
  apiName: 'TaxExemptAssessment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assessmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaxExemptAssessment',
  },
} satisfies TaxExemptAssessment & { internalDoNotUseMetadata: { rid: string } } as TaxExemptAssessment;
