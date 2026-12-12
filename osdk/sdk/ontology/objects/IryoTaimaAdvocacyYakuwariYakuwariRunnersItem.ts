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

export namespace IryoTaimaAdvocacyYakuwariYakuwariRunnersItem {
  export type PropertyKeys = 'artifactId' | 'recordId' | 'runner' | 'title' | 'weight';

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
    readonly runner: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Weight'
     */
    readonly weight: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    IryoTaimaAdvocacyYakuwariYakuwariRunnersItem,
    IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Props =
      keyof IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Props,
  > = $Osdk.Instance<IryoTaimaAdvocacyYakuwariYakuwariRunnersItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Props =
      keyof IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IryoTaimaAdvocacyYakuwariYakuwariRunnersItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IryoTaimaAdvocacyYakuwariYakuwariRunnersItem';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.ObjectSet;
    props: IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Props;
    linksType: IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Links;
    strictProps: IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.StrictProps;
    requiredProps: 'recordId';
    apiName: 'IryoTaimaAdvocacyYakuwariYakuwariRunnersItem';
    description: undefined;
    displayName: 'IryoTaimaAdvocacyYakuwari :yakuwari/runners Item';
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
      runner: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Weight'
       */
      weight: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.IryoTaimaAdvocacyYakuwariYakuwariRunnersItem';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const IryoTaimaAdvocacyYakuwariYakuwariRunnersItem = {
  type: 'object',
  apiName: 'IryoTaimaAdvocacyYakuwariYakuwariRunnersItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IryoTaimaAdvocacyYakuwariYakuwariRunnersItem',
  },
} satisfies IryoTaimaAdvocacyYakuwariYakuwariRunnersItem & {
  internalDoNotUseMetadata: { rid: string };
} as IryoTaimaAdvocacyYakuwariYakuwariRunnersItem;
