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

export namespace IryoTaimaAdvocacyYakuwariRecord {
  export type PropertyKeys =
    'artifactId' | 'recordId' | 'title' | 'yakuwariCapabilities' | 'yakuwariId' | 'yakuwariRunners';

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
    readonly recordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly yakuwariCapabilities: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly yakuwariId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly yakuwariRunners: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    IryoTaimaAdvocacyYakuwariRecord,
    IryoTaimaAdvocacyYakuwariRecord.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IryoTaimaAdvocacyYakuwariRecord.Props = keyof IryoTaimaAdvocacyYakuwariRecord.Props,
  > = $Osdk.Instance<IryoTaimaAdvocacyYakuwariRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IryoTaimaAdvocacyYakuwariRecord.Props = keyof IryoTaimaAdvocacyYakuwariRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IryoTaimaAdvocacyYakuwariRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IryoTaimaAdvocacyYakuwariRecord';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IryoTaimaAdvocacyYakuwariRecord.ObjectSet;
    props: IryoTaimaAdvocacyYakuwariRecord.Props;
    linksType: IryoTaimaAdvocacyYakuwariRecord.Links;
    strictProps: IryoTaimaAdvocacyYakuwariRecord.StrictProps;
    requiredProps: 'recordId';
    apiName: 'IryoTaimaAdvocacyYakuwariRecord';
    description: undefined;
    displayName: 'IryoTaimaAdvocacyYakuwari Record';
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
      recordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      yakuwariCapabilities: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      yakuwariId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      yakuwariRunners: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IryoTaimaAdvocacyYakuwariRecord';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const IryoTaimaAdvocacyYakuwariRecord = {
  type: 'object',
  apiName: 'IryoTaimaAdvocacyYakuwariRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IryoTaimaAdvocacyYakuwariRecord',
  },
} satisfies IryoTaimaAdvocacyYakuwariRecord & {
  internalDoNotUseMetadata: { rid: string };
} as IryoTaimaAdvocacyYakuwariRecord;
