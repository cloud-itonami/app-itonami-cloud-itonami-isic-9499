import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createPhysicsRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cases: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    physicsSchema: {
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
    repo: {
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

    readonly cases?: ActionParam.PrimitiveType<'string'> | null;

    readonly physicsSchema?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repo?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createPhysicsRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createPhysicsRecord.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [cases]
 * @param {ActionParam.PrimitiveType<"string">} [physicsSchema]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [repo]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface createPhysicsRecord extends ActionDefinition<createPhysicsRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createPhysicsRecord';
    description: '';
    displayName: 'Create Physics Record';
    modifiedEntities: {
      PhysicsRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: createPhysicsRecord.ParamsDefinition;
    rid: 'ri.action.create-physics-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-physics-record';

    signatures: createPhysicsRecord.Signatures;
  };
  apiName: 'createPhysicsRecord';
  type: 'action';
  unsanitizedApiName: 'create-physics-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const createPhysicsRecord: createPhysicsRecord = {
  apiName: 'createPhysicsRecord',
  type: 'action',
  unsanitizedApiName: 'create-physics-record',
  osdkMetadata: $osdkMetadata,
};
