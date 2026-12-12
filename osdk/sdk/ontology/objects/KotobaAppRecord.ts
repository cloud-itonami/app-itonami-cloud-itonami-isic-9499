import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EdnArtifactIndex } from './EdnArtifactIndex.js';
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

export namespace KotobaAppRecord {
  export type PropertyKeys =
    | 'artifactId'
    | 'kotobaAppBundleCid'
    | 'kotobaAppEmbedUrl'
    | 'kotobaAppId'
    | 'kotobaAppKind'
    | 'published'
    | 'recordId'
    | 'title';

  export interface Links {
    readonly sourceArtifact: $SingleLinkAccessor<EdnArtifactIndex>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly kotobaAppBundleCid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly kotobaAppEmbedUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly kotobaAppId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly kotobaAppKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly published: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly recordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly title: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KotobaAppRecord, KotobaAppRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotobaAppRecord.Props = keyof KotobaAppRecord.Props,
  > = $Osdk.Instance<KotobaAppRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotobaAppRecord.Props = keyof KotobaAppRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KotobaAppRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KotobaAppRecord';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KotobaAppRecord.ObjectSet;
    props: KotobaAppRecord.Props;
    linksType: KotobaAppRecord.Links;
    strictProps: KotobaAppRecord.StrictProps;
    requiredProps: 'recordId';
    apiName: 'KotobaAppRecord';
    description: undefined;
    displayName: 'KotobaApp Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      sourceArtifact: $ObjectMetadata.Link<EdnArtifactIndex, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'recordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      kotobaAppBundleCid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      kotobaAppEmbedUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      kotobaAppId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      kotobaAppKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      published: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      recordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.KotobaAppRecord';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const KotobaAppRecord = {
  type: 'object',
  apiName: 'KotobaAppRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KotobaAppRecord',
  },
} satisfies KotobaAppRecord & { internalDoNotUseMetadata: { rid: string } } as KotobaAppRecord;
