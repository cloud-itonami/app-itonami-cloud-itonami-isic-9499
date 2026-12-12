import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { BlueprintRecord } from '../objects/BlueprintRecord.js';

export namespace modifyBlueprintRecord {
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
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<BlueprintRecord>;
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

    readonly objectToModifyParameter: ActionParam.ObjectType<BlueprintRecord>;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyBlueprintRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyBlueprintRecord.Params>,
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
 * @param {ActionParam.ObjectType<BlueprintRecord>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface modifyBlueprintRecord extends ActionDefinition<modifyBlueprintRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyBlueprintRecord';
    description: '';
    displayName: 'Modify Blueprint Record';
    modifiedEntities: {
      BlueprintRecord: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyBlueprintRecord.ParamsDefinition;
    rid: 'ri.action.modify-blueprint-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-blueprint-record';

    signatures: modifyBlueprintRecord.Signatures;
  };
  apiName: 'modifyBlueprintRecord';
  type: 'action';
  unsanitizedApiName: 'modify-blueprint-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyBlueprintRecord: modifyBlueprintRecord = {
  apiName: 'modifyBlueprintRecord',
  type: 'action',
  unsanitizedApiName: 'modify-blueprint-record',
  osdkMetadata: $osdkMetadata,
};
