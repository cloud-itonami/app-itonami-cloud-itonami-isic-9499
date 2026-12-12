import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runner?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly weight?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [runner]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"integer">} [weight]
 */
export interface createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem extends ActionDefinition<createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem';
    description: '';
    displayName: 'Create IryoTaimaAdvocacyYakuwari :yakuwari/runners Item';
    modifiedEntities: {
      IryoTaimaAdvocacyYakuwariYakuwariRunnersItem: {
        created: true;
        modified: false;
      };
    };
    parameters: createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem.ParamsDefinition;
    rid: 'ri.action.create-iryo-taima-advocacy-yakuwari-yakuwari-runners-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-iryo-taima-advocacy-yakuwari-yakuwari-runners-item';

    signatures: createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem.Signatures;
  };
  apiName: 'createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem';
  type: 'action';
  unsanitizedApiName: 'create-iryo-taima-advocacy-yakuwari-yakuwari-runners-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem: createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem = {
  apiName: 'createIryoTaimaAdvocacyYakuwariYakuwariRunnersItem',
  type: 'action',
  unsanitizedApiName: 'create-iryo-taima-advocacy-yakuwari-yakuwari-runners-item',
  osdkMetadata: $osdkMetadata,
};
