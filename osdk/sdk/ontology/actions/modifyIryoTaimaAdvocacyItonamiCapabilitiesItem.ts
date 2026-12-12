import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { IryoTaimaAdvocacyItonamiCapabilitiesItem } from '../objects/IryoTaimaAdvocacyItonamiCapabilitiesItem.js';

export namespace modifyIryoTaimaAdvocacyItonamiCapabilitiesItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capability: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    decision: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<IryoTaimaAdvocacyItonamiCapabilitiesItem>;
    };
    title: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capability?: ActionParam.PrimitiveType<'string'> | null;

    readonly decision?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<IryoTaimaAdvocacyItonamiCapabilitiesItem>;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyIryoTaimaAdvocacyItonamiCapabilitiesItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyIryoTaimaAdvocacyItonamiCapabilitiesItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"string">} [capability]
 * @param {ActionParam.PrimitiveType<"string">} [decision]
 * @param {ActionParam.ObjectType<IryoTaimaAdvocacyItonamiCapabilitiesItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface modifyIryoTaimaAdvocacyItonamiCapabilitiesItem extends ActionDefinition<modifyIryoTaimaAdvocacyItonamiCapabilitiesItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyIryoTaimaAdvocacyItonamiCapabilitiesItem';
    description: '';
    displayName: 'Modify IryoTaimaAdvocacyItonami :capabilities Item';
    modifiedEntities: {
      IryoTaimaAdvocacyItonamiCapabilitiesItem: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyIryoTaimaAdvocacyItonamiCapabilitiesItem.ParamsDefinition;
    rid: 'ri.action.modify-iryo-taima-advocacy-itonami-capabilities-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-iryo-taima-advocacy-itonami-capabilities-item';

    signatures: modifyIryoTaimaAdvocacyItonamiCapabilitiesItem.Signatures;
  };
  apiName: 'modifyIryoTaimaAdvocacyItonamiCapabilitiesItem';
  type: 'action';
  unsanitizedApiName: 'modify-iryo-taima-advocacy-itonami-capabilities-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyIryoTaimaAdvocacyItonamiCapabilitiesItem: modifyIryoTaimaAdvocacyItonamiCapabilitiesItem = {
  apiName: 'modifyIryoTaimaAdvocacyItonamiCapabilitiesItem',
  type: 'action',
  unsanitizedApiName: 'modify-iryo-taima-advocacy-itonami-capabilities-item',
  osdkMetadata: $osdkMetadata,
};
