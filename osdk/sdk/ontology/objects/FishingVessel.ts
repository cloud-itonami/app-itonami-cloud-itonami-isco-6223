import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrewMember } from './CrewMember.js';
import type { WatchSchedule } from './WatchSchedule.js';
import type { SupplyOrder } from './SupplyOrder.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FishingVessel {
  export type PropertyKeys =
    | 'commissionedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'grossTonnage'
    | 'homePort'
    | 'imoNumber'
    | 'isActive'
    | 'updatedAt'
    | 'validationDigest'
    | 'vesselName';

  export interface Links {
    readonly crewMembers: CrewMember.ObjectSet;
    readonly supplyOrders: SupplyOrder.ObjectSet;
    readonly watchSchedules: WatchSchedule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommissionedAt'
     */
    readonly commissionedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrossTonnage'
     */
    readonly grossTonnage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HomePort'
     */
    readonly homePort: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ImoNumber'
     */
    readonly imoNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VesselName'
     */
    readonly vesselName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FishingVessel, FishingVessel.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FishingVessel.Props = keyof FishingVessel.Props,
  > = $Osdk.Instance<FishingVessel, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FishingVessel.Props = keyof FishingVessel.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FishingVessel extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FishingVessel';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FishingVessel.ObjectSet;
    props: FishingVessel.Props;
    linksType: FishingVessel.Links;
    strictProps: FishingVessel.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FishingVessel';
    description: 'A deep-sea fishing vessel registered under the operator, carrying crew and equipment for catch operations.';
    displayName: 'Fishing Vessel';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      crewMembers: $ObjectMetadata.Link<CrewMember, true>;
      supplyOrders: $ObjectMetadata.Link<SupplyOrder, true>;
      watchSchedules: $ObjectMetadata.Link<WatchSchedule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommissionedAt'
       */
      commissionedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrossTonnage'
       */
      grossTonnage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HomePort'
       */
      homePort: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ImoNumber'
       */
      imoNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VesselName'
       */
      vesselName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FishingVessel';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FishingVessel = {
  type: 'object',
  apiName: 'FishingVessel',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FishingVessel',
  },
} satisfies FishingVessel & { internalDoNotUseMetadata: { rid: string } } as FishingVessel;
