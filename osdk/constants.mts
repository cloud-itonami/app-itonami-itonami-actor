export const REPO_FULL_NAME = "cloud-itonami/app-itonami-itonami-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-itonami-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamifactoryoperationsobserver" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiItonamiActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Factory Operations Observer" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami operations-observation organ of the Tamaki artificial organism, modelling station diagnostics, improvement proposals, vision detections, fleet telemetry, and operator-gated re" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-factory-operations-observer-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FactoryStation": "entityId",
  "DiagnosticFinding": "entityId",
  "ImprovementProposal": "entityId",
  "VisionDetection": "entityId",
  "FleetTelemetryRecord": "entityId",
  "OpsHistoryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-factory-station": {
    "objectType": "FactoryStation",
    "primaryKey": "entityId"
  },
  "emit-diagnostic-finding": {
    "objectType": "DiagnosticFinding",
    "primaryKey": "entityId"
  },
  "submit-improvement-proposal": {
    "objectType": "ImprovementProposal",
    "primaryKey": "entityId"
  },
  "ingest-vision-detection": {
    "objectType": "VisionDetection",
    "primaryKey": "entityId"
  },
  "archive-ops-history-entry": {
    "objectType": "OpsHistoryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
