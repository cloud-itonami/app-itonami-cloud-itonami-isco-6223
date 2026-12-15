import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logCatchRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catchDate: {
      displayName: 'CatchDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    catchZone: {
      displayName: 'CatchZone';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    speciesCode: {
      displayName: 'SpeciesCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    weightKg: {
      displayName: 'WeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records a new fish catch entry with species, weight, and zone data, routing through the actor state-graph for governor verification.
   */
  export interface Params {
    readonly catchDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly catchZone?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly speciesCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightKg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new fish catch entry with species, weight, and zone data, routing through the actor state-graph for governor verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logCatchRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logCatchRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new fish catch entry with species, weight, and zone data, routing through the actor state-graph for governor verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} catchDate
 * @param {ActionParam.PrimitiveType<"string">} [catchZone]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} speciesCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightKg
 */
export interface logCatchRecord extends ActionDefinition<logCatchRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logCatchRecord';
    description: 'Records a new fish catch entry with species, weight, and zone data, routing through the actor state-graph for governor verification.';
    displayName: 'Log Catch Record';
    modifiedEntities: {
      CatchRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logCatchRecord.ParamsDefinition;
    rid: 'ri.action.log-catch-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-catch-record';

    signatures: logCatchRecord.Signatures;
  };
  apiName: 'logCatchRecord';
  type: 'action';
  unsanitizedApiName: 'log-catch-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logCatchRecord: logCatchRecord = {
  apiName: 'logCatchRecord',
  type: 'action',
  unsanitizedApiName: 'log-catch-record',
  osdkMetadata: $osdkMetadata,
};
