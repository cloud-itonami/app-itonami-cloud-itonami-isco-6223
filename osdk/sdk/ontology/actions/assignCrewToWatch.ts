import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToWatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isGovernorApproved: {
      displayName: 'IsGovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduleEnd: {
      displayName: 'ScheduleEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduleStart: {
      displayName: 'ScheduleStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalCrewAssigned: {
      displayName: 'TotalCrewAssigned';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    watchRotation: {
      displayName: 'WatchRotation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assigns a crew member to a specific watch schedule slot, triggering governor approval if the schedule exceeds crew capacity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGovernorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduleEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduleStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalCrewAssigned?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly watchRotation: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a crew member to a specific watch schedule slot, triggering governor approval if the schedule exceeds crew capacity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToWatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToWatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a crew member to a specific watch schedule slot, triggering governor approval if the schedule exceeds crew capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGovernorApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduleEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduleStart
 * @param {ActionParam.PrimitiveType<"integer">} [totalCrewAssigned]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} watchRotation
 */
export interface assignCrewToWatch extends ActionDefinition<assignCrewToWatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToWatch';
    description: 'Assigns a crew member to a specific watch schedule slot, triggering governor approval if the schedule exceeds crew capacity.';
    displayName: 'Assign Crew to Watch';
    modifiedEntities: {
      WatchSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToWatch.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-watch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-watch';

    signatures: assignCrewToWatch.Signatures;
  };
  apiName: 'assignCrewToWatch';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-watch';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToWatch: assignCrewToWatch = {
  apiName: 'assignCrewToWatch',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-watch',
  osdkMetadata: $osdkMetadata,
};
