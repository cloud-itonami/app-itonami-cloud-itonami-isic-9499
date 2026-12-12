import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createBlueprintRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintDomain: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintGovernor: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintIsicRev5: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintLicense: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintMaturity: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintName: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintOptionalTechnologies: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintRequiredTechnologies: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintRobotics: {
      displayName: 'ItonamiBlueprintRobotics';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itonamiBlueprintSocialImpact: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itonamiBlueprintStatus: {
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
    title: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintDomain?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintGovernor?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintId?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintIsicRev5?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintLicense?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintMaturity?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintName?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintOptionalTechnologies?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintRequiredTechnologies?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintRobotics?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itonamiBlueprintSocialImpact?: ActionParam.PrimitiveType<'string'> | null;

    readonly itonamiBlueprintStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createBlueprintRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createBlueprintRecord.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintDomain]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintGovernor]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintId]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintIsicRev5]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintLicense]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintMaturity]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintName]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintOptionalTechnologies]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintRequiredTechnologies]
 * @param {ActionParam.PrimitiveType<"boolean">} [itonamiBlueprintRobotics]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintSocialImpact]
 * @param {ActionParam.PrimitiveType<"string">} [itonamiBlueprintStatus]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface createBlueprintRecord extends ActionDefinition<createBlueprintRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createBlueprintRecord';
    description: '';
    displayName: 'Create Blueprint Record';
    modifiedEntities: {
      BlueprintRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: createBlueprintRecord.ParamsDefinition;
    rid: 'ri.action.create-blueprint-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-blueprint-record';

    signatures: createBlueprintRecord.Signatures;
  };
  apiName: 'createBlueprintRecord';
  type: 'action';
  unsanitizedApiName: 'create-blueprint-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const createBlueprintRecord: createBlueprintRecord = {
  apiName: 'createBlueprintRecord',
  type: 'action',
  unsanitizedApiName: 'create-blueprint-record',
  osdkMetadata: $osdkMetadata,
};
