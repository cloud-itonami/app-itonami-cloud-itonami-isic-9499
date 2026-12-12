import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BlueprintRecord } from './BlueprintRecord.js';
import type { KotobaAppRecord } from './KotobaAppRecord.js';
import type { IryoTaimaAdvocacyItonamiRecord } from './IryoTaimaAdvocacyItonamiRecord.js';
import type { IryoTaimaAdvocacyItonamiCapabilitiesItem } from './IryoTaimaAdvocacyItonamiCapabilitiesItem.js';
import type { IryoTaimaAdvocacyYakuwariRecord } from './IryoTaimaAdvocacyYakuwariRecord.js';
import type { IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem } from './IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.js';
import type { IryoTaimaAdvocacyYakuwariYakuwariRunnersItem } from './IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.js';
import type { PhysicsRecord } from './PhysicsRecord.js';
import type { PhysicsCasesItem } from './PhysicsCasesItem.js';
import type { GovernanceDecisionReceipt } from './GovernanceDecisionReceipt.js';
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

export namespace EdnArtifactIndex {
  export type PropertyKeys =
    'artifactId' | 'dualMaintenanceMode' | 'relativePath' | 'repoId' | 'schemaKind' | 'sourceSha256';

  export interface Links {
    readonly itemsBlueprintRecord: BlueprintRecord.ObjectSet;
    readonly itemsGovernanceDecisionReceipt: GovernanceDecisionReceipt.ObjectSet;
    readonly itemsIryoTaimaAdvocacyItonamiCapabilitiesItem: IryoTaimaAdvocacyItonamiCapabilitiesItem.ObjectSet;
    readonly itemsIryoTaimaAdvocacyItonamiRecord: IryoTaimaAdvocacyItonamiRecord.ObjectSet;
    readonly itemsIryoTaimaAdvocacyYakuwariRecord: IryoTaimaAdvocacyYakuwariRecord.ObjectSet;
    readonly itemsIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem: IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.ObjectSet;
    readonly itemsIryoTaimaAdvocacyYakuwariYakuwariRunnersItem: IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.ObjectSet;
    readonly itemsKotobaAppRecord: KotobaAppRecord.ObjectSet;
    readonly itemsPhysicsCasesItem: PhysicsCasesItem.ObjectSet;
    readonly itemsPhysicsRecord: PhysicsRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly dualMaintenanceMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly relativePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly repoId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly schemaKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly sourceSha256: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EdnArtifactIndex, EdnArtifactIndex.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EdnArtifactIndex.Props = keyof EdnArtifactIndex.Props,
  > = $Osdk.Instance<EdnArtifactIndex, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EdnArtifactIndex.Props = keyof EdnArtifactIndex.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EdnArtifactIndex extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EdnArtifactIndex';
  primaryKeyApiName: 'artifactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EdnArtifactIndex.ObjectSet;
    props: EdnArtifactIndex.Props;
    linksType: EdnArtifactIndex.Links;
    strictProps: EdnArtifactIndex.StrictProps;
    requiredProps: 'artifactId';
    apiName: 'EdnArtifactIndex';
    description: undefined;
    displayName: 'EDN Artifact Index';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      itemsBlueprintRecord: $ObjectMetadata.Link<BlueprintRecord, true>;
      itemsGovernanceDecisionReceipt: $ObjectMetadata.Link<GovernanceDecisionReceipt, true>;
      itemsIryoTaimaAdvocacyItonamiCapabilitiesItem: $ObjectMetadata.Link<
        IryoTaimaAdvocacyItonamiCapabilitiesItem,
        true
      >;
      itemsIryoTaimaAdvocacyItonamiRecord: $ObjectMetadata.Link<IryoTaimaAdvocacyItonamiRecord, true>;
      itemsIryoTaimaAdvocacyYakuwariRecord: $ObjectMetadata.Link<IryoTaimaAdvocacyYakuwariRecord, true>;
      itemsIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem: $ObjectMetadata.Link<
        IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem,
        true
      >;
      itemsIryoTaimaAdvocacyYakuwariYakuwariRunnersItem: $ObjectMetadata.Link<
        IryoTaimaAdvocacyYakuwariYakuwariRunnersItem,
        true
      >;
      itemsKotobaAppRecord: $ObjectMetadata.Link<KotobaAppRecord, true>;
      itemsPhysicsCasesItem: $ObjectMetadata.Link<PhysicsCasesItem, true>;
      itemsPhysicsRecord: $ObjectMetadata.Link<PhysicsRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'artifactId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      dualMaintenanceMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      relativePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      repoId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      schemaKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      sourceSha256: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EdnArtifactIndex';
    status: 'ACTIVE';
    titleProperty: 'relativePath';
    type: 'object';
    visibility: undefined;
  };
}

export const EdnArtifactIndex = {
  type: 'object',
  apiName: 'EdnArtifactIndex',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'artifactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EdnArtifactIndex',
  },
} satisfies EdnArtifactIndex & { internalDoNotUseMetadata: { rid: string } } as EdnArtifactIndex;
