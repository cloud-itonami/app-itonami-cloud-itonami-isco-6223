import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateGovernorApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionType: {
      displayName: 'ActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorState: {
      displayName: 'ActorState';
      multiplicity: false;
      nullable: false;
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
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    timestamp: {
      displayName: 'Timestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
  };

  /**
   * Triggers a human-in-the-loop interrupt when the governor cannot autonomously approve a schedule or catch record, logging the escalation.
   */
  export interface Params {
    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly actorState: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly timestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a human-in-the-loop interrupt when the governor cannot autonomously approve a schedule or catch record, logging the escalation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateGovernorApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateGovernorApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a human-in-the-loop interrupt when the governor cannot autonomously approve a schedule or catch record, logging the escalation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"string">} actorState
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorVerdict]
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"timestamp">} timestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateGovernorApproval extends ActionDefinition<escalateGovernorApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateGovernorApproval';
    description: 'Triggers a human-in-the-loop interrupt when the governor cannot autonomously approve a schedule or catch record, logging the escalation.';
    displayName: 'Escalate Governor Approval';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateGovernorApproval.ParamsDefinition;
    rid: 'ri.action.escalate-governor-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-governor-approval';

    signatures: escalateGovernorApproval.Signatures;
  };
  apiName: 'escalateGovernorApproval';
  type: 'action';
  unsanitizedApiName: 'escalate-governor-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateGovernorApproval: escalateGovernorApproval = {
  apiName: 'escalateGovernorApproval',
  type: 'action',
  unsanitizedApiName: 'escalate-governor-approval',
  osdkMetadata: $osdkMetadata,
};
