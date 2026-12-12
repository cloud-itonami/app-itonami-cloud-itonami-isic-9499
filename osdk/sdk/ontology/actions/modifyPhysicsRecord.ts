import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { PhysicsRecord } from '../objects/PhysicsRecord.js';

export namespace modifyPhysicsRecord {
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
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<PhysicsRecord>;
    };
    physicsSchema: {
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

    readonly objectToModifyParameter: ActionParam.ObjectType<PhysicsRecord>;

    readonly physicsSchema?: ActionParam.PrimitiveType<'string'> | null;

    readonly repo?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyPhysicsRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyPhysicsRecord.Params>,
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
 * @param {ActionParam.ObjectType<PhysicsRecord>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [physicsSchema]
 * @param {ActionParam.PrimitiveType<"string">} [repo]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface modifyPhysicsRecord extends ActionDefinition<modifyPhysicsRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyPhysicsRecord';
    description: '';
    displayName: 'Modify Physics Record';
    modifiedEntities: {
      PhysicsRecord: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyPhysicsRecord.ParamsDefinition;
    rid: 'ri.action.modify-physics-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-physics-record';

    signatures: modifyPhysicsRecord.Signatures;
  };
  apiName: 'modifyPhysicsRecord';
  type: 'action';
  unsanitizedApiName: 'modify-physics-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyPhysicsRecord: modifyPhysicsRecord = {
  apiName: 'modifyPhysicsRecord',
  type: 'action',
  unsanitizedApiName: 'modify-physics-record',
  osdkMetadata: $osdkMetadata,
};
