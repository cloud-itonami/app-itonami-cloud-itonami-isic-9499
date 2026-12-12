import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createPhysicsCasesItem {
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
    recordId: {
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

    readonly params?: ActionParam.PrimitiveType<'string'> | null;

    readonly procedure?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantity?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sweep?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createPhysicsCasesItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createPhysicsCasesItem.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [params]
 * @param {ActionParam.PrimitiveType<"string">} [procedure]
 * @param {ActionParam.PrimitiveType<"string">} [quantity]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [sweep]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface createPhysicsCasesItem extends ActionDefinition<createPhysicsCasesItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createPhysicsCasesItem';
    description: '';
    displayName: 'Create Physics :cases Item';
    modifiedEntities: {
      PhysicsCasesItem: {
        created: true;
        modified: false;
      };
    };
    parameters: createPhysicsCasesItem.ParamsDefinition;
    rid: 'ri.action.create-physics-cases-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-physics-cases-item';

    signatures: createPhysicsCasesItem.Signatures;
  };
  apiName: 'createPhysicsCasesItem';
  type: 'action';
  unsanitizedApiName: 'create-physics-cases-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const createPhysicsCasesItem: createPhysicsCasesItem = {
  apiName: 'createPhysicsCasesItem',
  type: 'action',
  unsanitizedApiName: 'create-physics-cases-item',
  osdkMetadata: $osdkMetadata,
};
