import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6223 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFishingVessel = defineObject({
  apiName: "FishingVessel",
  displayName: "Fishing Vessel",
  pluralDisplayName: "Fishing Vessels",
  description: "A deep-sea fishing vessel registered under the operator, carrying crew and equipment for catch operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselName: str(),
    imoNumber: str(),
    grossTonnage: dbl(),
    homePort: str(),
    commissionedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual crew member assigned to a fishing vessel, holding a specific watch/duty role under ISCO-08 6223.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    dutyRole: str(),
    certificationLevel: str(),
    joinedAt: ts(),
    isOnWatch: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWatchSchedule = defineObject({
  apiName: "WatchSchedule",
  displayName: "Watch Schedule",
  pluralDisplayName: "Watch Schedules",
  description: "A scheduled watch/duty rotation for crew members aboard a fishing vessel, managed by the governor-gated actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleStart: ts(),
    scheduleEnd: ts(),
    watchRotation: str(),
    isGovernorApproved: bool(),
    totalCrewAssigned: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatchRecord = defineObject({
  apiName: "CatchRecord",
  displayName: "Catch Record",
  pluralDisplayName: "Catch Records",
  description: "A logged record of fish catch during a fishing operation, supporting transparency and audit requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    speciesCode: str(),
    weightKg: dbl(),
    catchDate: ts(),
    catchZone: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A logistics coordination record for provisioning a fishing vessel with fuel, gear, provisions, and equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderType: str(),
    quantity: int(),
    orderedAt: ts(),
    estimatedArrival: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing governor decisions, actor state transitions, and human-in-the-loop approvals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorState: str(),
    timestamp: ts(),
    isEscalated: bool(),
    governorVerdict: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselCrewAssignment = defineLink({
  apiName: "vesselCrewAssignment",
  one: {
    object: objFishingVessel,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewMember,
    metadata: {
      apiName: "assignedVessel",
      displayName: "assignedVessel",
      pluralDisplayName: "assignedVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselWatchSchedule = defineLink({
  apiName: "vesselWatchSchedule",
  one: {
    object: objFishingVessel,
    metadata: {
      apiName: "watchSchedules",
      displayName: "watchSchedules",
      pluralDisplayName: "watchSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWatchSchedule,
    metadata: {
      apiName: "assignedVessel",
      displayName: "assignedVessel",
      pluralDisplayName: "assignedVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWatchCatchLog = defineLink({
  apiName: "watchCatchLog",
  one: {
    object: objWatchSchedule,
    metadata: {
      apiName: "catchRecords",
      displayName: "catchRecords",
      pluralDisplayName: "catchRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatchRecord,
    metadata: {
      apiName: "loggedWatch",
      displayName: "loggedWatch",
      pluralDisplayName: "loggedWatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselSupplyOrder = defineLink({
  apiName: "vesselSupplyOrder",
  one: {
    object: objFishingVessel,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "orderedForVessel",
      displayName: "orderedForVessel",
      pluralDisplayName: "orderedForVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditGovernorDecision = defineLink({
  apiName: "auditGovernorDecision",
  one: {
    object: objWatchSchedule,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governedSchedule",
      displayName: "governedSchedule",
      pluralDisplayName: "governedSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewToWatch = defineCreateObjectAction({
  objectType: objWatchSchedule,
  apiName: "assign-crew-to-watch",
  displayName: "Assign Crew to Watch",
  description: "Assigns a crew member to a specific watch schedule slot, triggering governor approval if the schedule exceeds crew capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleStart: reqTs(),
    scheduleEnd: reqTs(),
    watchRotation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogCatchRecord = defineCreateObjectAction({
  objectType: objCatchRecord,
  apiName: "log-catch-record",
  displayName: "Log Catch Record",
  description: "Records a new fish catch entry with species, weight, and zone data, routing through the actor state-graph for governor verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    speciesCode: reqStr(),
    weightKg: reqDbl(),
    catchDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Creates a new supply order for vessel provisioning, with automatic logistics coordination and governor-gated fulfillment tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderType: reqStr(),
    quantity: reqInt(),
    orderedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorApproval = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "escalate-governor-approval",
  displayName: "Escalate Governor Approval",
  description: "Triggers a human-in-the-loop interrupt when the governor cannot autonomously approve a schedule or catch record, logging the escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorState: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateVessel = defineCreateObjectAction({
  objectType: objFishingVessel,
  apiName: "deactivate-vessel",
  displayName: "Deactivate Vessel",
  description: "Sets a vessel to inactive status, halting new watch assignments and supply orders while preserving historical audit records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vesselName: reqStr(),
    imoNumber: reqStr(),
    grossTonnage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
