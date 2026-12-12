import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem } from '../objects/IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.js';

export namespace modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem {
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
    note: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem>;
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

    readonly note?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem>;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [note]
 * @param {ActionParam.ObjectType<IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem extends ActionDefinition<modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem';
    description: '';
    displayName: 'Modify IryoTaimaAdvocacyYakuwari :yakuwari/capabilities Item';
    modifiedEntities: {
      IryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.ParamsDefinition;
    rid: 'ri.action.modify-iryo-taima-advocacy-yakuwari-yakuwari-capabilities-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-iryo-taima-advocacy-yakuwari-yakuwari-capabilities-item';

    signatures: modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem.Signatures;
  };
  apiName: 'modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem';
  type: 'action';
  unsanitizedApiName: 'modify-iryo-taima-advocacy-yakuwari-yakuwari-capabilities-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem: modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem =
  {
    apiName: 'modifyIryoTaimaAdvocacyYakuwariYakuwariCapabilitiesItem',
    type: 'action',
    unsanitizedApiName: 'modify-iryo-taima-advocacy-yakuwari-yakuwari-capabilities-item',
    osdkMetadata: $osdkMetadata,
  };
