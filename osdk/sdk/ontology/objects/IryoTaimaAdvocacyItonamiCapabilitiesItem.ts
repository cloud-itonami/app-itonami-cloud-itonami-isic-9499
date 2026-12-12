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

export namespace IryoTaimaAdvocacyItonamiCapabilitiesItem {
  export type PropertyKeys = 'artifactId' | 'capability' | 'decision' | 'recordId' | 'title';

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
    readonly capability: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly decision: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<
    IryoTaimaAdvocacyItonamiCapabilitiesItem,
    IryoTaimaAdvocacyItonamiCapabilitiesItem.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IryoTaimaAdvocacyItonamiCapabilitiesItem.Props =
      keyof IryoTaimaAdvocacyItonamiCapabilitiesItem.Props,
  > = $Osdk.Instance<IryoTaimaAdvocacyItonamiCapabilitiesItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IryoTaimaAdvocacyItonamiCapabilitiesItem.Props =
      keyof IryoTaimaAdvocacyItonamiCapabilitiesItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IryoTaimaAdvocacyItonamiCapabilitiesItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IryoTaimaAdvocacyItonamiCapabilitiesItem';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IryoTaimaAdvocacyItonamiCapabilitiesItem.ObjectSet;
    props: IryoTaimaAdvocacyItonamiCapabilitiesItem.Props;
    linksType: IryoTaimaAdvocacyItonamiCapabilitiesItem.Links;
    strictProps: IryoTaimaAdvocacyItonamiCapabilitiesItem.StrictProps;
    requiredProps: 'recordId';
    apiName: 'IryoTaimaAdvocacyItonamiCapabilitiesItem';
    description: undefined;
    displayName: 'IryoTaimaAdvocacyItonami :capabilities Item';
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
      capability: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      decision: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.IryoTaimaAdvocacyItonamiCapabilitiesItem';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const IryoTaimaAdvocacyItonamiCapabilitiesItem = {
  type: 'object',
  apiName: 'IryoTaimaAdvocacyItonamiCapabilitiesItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IryoTaimaAdvocacyItonamiCapabilitiesItem',
  },
} satisfies IryoTaimaAdvocacyItonamiCapabilitiesItem & {
  internalDoNotUseMetadata: { rid: string };
} as IryoTaimaAdvocacyItonamiCapabilitiesItem;
