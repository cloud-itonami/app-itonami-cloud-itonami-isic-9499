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

export namespace IryoTaimaAdvocacyItonamiRecord {
  export type PropertyKeys =
    | 'agentKind'
    | 'artifactId'
    | 'authority'
    | 'bundle'
    | 'capabilities'
    | 'cron'
    | 'ids'
    | 'inference'
    | 'invocation'
    | 'itonamiSchema'
    | 'orgWorld'
    | 'placement'
    | 'profileDescription'
    | 'profileHermesCompatible'
    | 'profileId'
    | 'recordId'
    | 'runtime'
    | 'state'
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
    readonly agentKind: $PropType['string'] | undefined;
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
    readonly authority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly bundle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly capabilities: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ItonamiBlueprintRobotics'
     */
    readonly cron: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly ids: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly inference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly invocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly itonamiSchema: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly orgWorld: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly placement: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly profileDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ItonamiBlueprintRobotics'
     */
    readonly profileHermesCompatible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly profileId: $PropType['string'] | undefined;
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
    readonly runtime: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly state: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly title: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    IryoTaimaAdvocacyItonamiRecord,
    IryoTaimaAdvocacyItonamiRecord.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IryoTaimaAdvocacyItonamiRecord.Props = keyof IryoTaimaAdvocacyItonamiRecord.Props,
  > = $Osdk.Instance<IryoTaimaAdvocacyItonamiRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IryoTaimaAdvocacyItonamiRecord.Props = keyof IryoTaimaAdvocacyItonamiRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IryoTaimaAdvocacyItonamiRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IryoTaimaAdvocacyItonamiRecord';
  primaryKeyApiName: 'recordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IryoTaimaAdvocacyItonamiRecord.ObjectSet;
    props: IryoTaimaAdvocacyItonamiRecord.Props;
    linksType: IryoTaimaAdvocacyItonamiRecord.Links;
    strictProps: IryoTaimaAdvocacyItonamiRecord.StrictProps;
    requiredProps: 'recordId';
    apiName: 'IryoTaimaAdvocacyItonamiRecord';
    description: undefined;
    displayName: 'IryoTaimaAdvocacyItonami Record';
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
      agentKind: $PropertyDef<'string', 'nullable', 'single'>;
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
      authority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      bundle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      capabilities: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ItonamiBlueprintRobotics'
       */
      cron: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      ids: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      inference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      invocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      itonamiSchema: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      orgWorld: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      placement: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      profileDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ItonamiBlueprintRobotics'
       */
      profileHermesCompatible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      profileId: $PropertyDef<'string', 'nullable', 'single'>;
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
      runtime: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IryoTaimaAdvocacyItonamiRecord';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const IryoTaimaAdvocacyItonamiRecord = {
  type: 'object',
  apiName: 'IryoTaimaAdvocacyItonamiRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IryoTaimaAdvocacyItonamiRecord',
  },
} satisfies IryoTaimaAdvocacyItonamiRecord & {
  internalDoNotUseMetadata: { rid: string };
} as IryoTaimaAdvocacyItonamiRecord;
