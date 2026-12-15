import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateVessel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commissionedAt: {
      displayName: 'CommissionedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    grossTonnage: {
      displayName: 'GrossTonnage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    homePort: {
      displayName: 'HomePort';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    imoNumber: {
      displayName: 'ImoNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    vesselName: {
      displayName: 'VesselName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets a vessel to inactive status, halting new watch assignments and supply orders while preserving historical audit records.
   */
  export interface Params {
    readonly commissionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossTonnage: ActionParam.PrimitiveType<'double'>;

    readonly homePort?: ActionParam.PrimitiveType<'string'> | null;

    readonly imoNumber: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a vessel to inactive status, halting new watch assignments and supply orders while preserving historical audit records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateVessel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateVessel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a vessel to inactive status, halting new watch assignments and supply orders while preserving historical audit records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [commissionedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossTonnage
 * @param {ActionParam.PrimitiveType<"string">} [homePort]
 * @param {ActionParam.PrimitiveType<"string">} imoNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselName
 */
export interface deactivateVessel extends ActionDefinition<deactivateVessel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateVessel';
    description: 'Sets a vessel to inactive status, halting new watch assignments and supply orders while preserving historical audit records.';
    displayName: 'Deactivate Vessel';
    modifiedEntities: {
      FishingVessel: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateVessel.ParamsDefinition;
    rid: 'ri.action.deactivate-vessel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-vessel';

    signatures: deactivateVessel.Signatures;
  };
  apiName: 'deactivateVessel';
  type: 'action';
  unsanitizedApiName: 'deactivate-vessel';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateVessel: deactivateVessel = {
  apiName: 'deactivateVessel',
  type: 'action',
  unsanitizedApiName: 'deactivate-vessel',
  osdkMetadata: $osdkMetadata,
};
