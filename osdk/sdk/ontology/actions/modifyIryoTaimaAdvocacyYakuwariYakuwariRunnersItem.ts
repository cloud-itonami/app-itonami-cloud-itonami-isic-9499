import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { IryoTaimaAdvocacyYakuwariYakuwariRunnersItem } from '../objects/IryoTaimaAdvocacyYakuwariYakuwariRunnersItem.js';

export namespace modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<IryoTaimaAdvocacyYakuwariYakuwariRunnersItem>;
    };
    runner: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    weight: {
      displayName: 'Weight';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<IryoTaimaAdvocacyYakuwariYakuwariRunnersItem>;

    readonly runner?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly weight?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Params>,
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
 * @param {ActionParam.ObjectType<IryoTaimaAdvocacyYakuwariYakuwariRunnersItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [runner]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"integer">} [weight]
 */
export interface modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem extends ActionDefinition<modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem';
    description: '';
    displayName: 'Modify IryoTaimaAdvocacyYakuwari :yakuwari/runners Item';
    modifiedEntities: {
      IryoTaimaAdvocacyYakuwariYakuwariRunnersItem: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem.ParamsDefinition;
    rid: 'ri.action.modify-iryo-taima-advocacy-yakuwari-yakuwari-runners-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-iryo-taima-advocacy-yakuwari-yakuwari-runners-item';

    signatures: modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Signatures;
  };
  apiName: 'modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem';
  type: 'action';
  unsanitizedApiName: 'modify-iryo-taima-advocacy-yakuwari-yakuwari-runners-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem: modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem = {
  apiName: 'modifyIryoTaimaAdvocacyYakuwariYakuwariRunnersItem',
  type: 'action',
  unsanitizedApiName: 'modify-iryo-taima-advocacy-yakuwari-yakuwari-runners-item',
  osdkMetadata: $osdkMetadata,
};
