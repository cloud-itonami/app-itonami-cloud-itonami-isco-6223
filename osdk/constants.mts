export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6223" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-622-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.deepseafisherycrewscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6223" as const;
export const ONTOLOGY_DISPLAY_NAME = "Deep-sea Fishery Crew Scheduling & Logistics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 6223 deep-sea fishery vessel operations, covering crew scheduling, catch logging, supply logistics, and audit-ledger governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/deep-sea-fishery-crew-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FishingVessel": "entityId",
  "CrewMember": "entityId",
  "WatchSchedule": "entityId",
  "CatchRecord": "entityId",
  "SupplyOrder": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-watch": {
    "objectType": "WatchSchedule",
    "primaryKey": "entityId"
  },
  "log-catch-record": {
    "objectType": "CatchRecord",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "escalate-governor-approval": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "deactivate-vessel": {
    "objectType": "FishingVessel",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
