import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { PhysicsCasesItem } from '../objects/PhysicsCasesItem.js';

export namespace modifyPhysicsCasesItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    boundary: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    id: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kind: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    limit: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<PhysicsCasesItem>;
    };
    params: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    procedure: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantity: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sweep: {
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
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly boundary?: ActionParam.PrimitiveType<'string'> | null;

    readonly id?: ActionParam.PrimitiveType<'string'> | null;

    readonly kind?: ActionParam.PrimitiveType<'string'> | null;

    readonly limit?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<PhysicsCasesItem>;

    readonly params?: ActionParam.PrimitiveType<'string'> | null;

    readonly procedure?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantity?: ActionParam.PrimitiveType<'string'> | null;

    readonly sweep?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyPhysicsCasesItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyPhysicsCasesItem.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [boundary]
 * @param {ActionParam.PrimitiveType<"string">} [id]
 * @param {ActionParam.PrimitiveType<"string">} [kind]
 * @param {ActionParam.PrimitiveType<"string">} [limit]
 * @param {ActionParam.ObjectType<PhysicsCasesItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [params]
 * @param {ActionParam.PrimitiveType<"string">} [procedure]
 * @param {ActionParam.PrimitiveType<"string">} [quantity]
 * @param {ActionParam.PrimitiveType<"string">} [sweep]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface modifyPhysicsCasesItem extends ActionDefinition<modifyPhysicsCasesItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyPhysicsCasesItem';
    description: '';
    displayName: 'Modify Physics :cases Item';
    modifiedEntities: {
      PhysicsCasesItem: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyPhysicsCasesItem.ParamsDefinition;
    rid: 'ri.action.modify-physics-cases-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-physics-cases-item';

    signatures: modifyPhysicsCasesItem.Signatures;
  };
  apiName: 'modifyPhysicsCasesItem';
  type: 'action';
  unsanitizedApiName: 'modify-physics-cases-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyPhysicsCasesItem: modifyPhysicsCasesItem = {
  apiName: 'modifyPhysicsCasesItem',
  type: 'action',
  unsanitizedApiName: 'modify-physics-cases-item',
  osdkMetadata: $osdkMetadata,
};
