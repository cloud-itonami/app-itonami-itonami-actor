export const REPO_FULL_NAME = "cloud-itonami/app-itonami-itonami-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-itonami-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamifactoryoperationsobserver" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiItonamiActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Factory Operations Observer" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami operations-observation organ of the Tamaki artificial organism, modelling factory stations, fleet telemetry, vision detections, diagnostic findings, improvement proposals, and" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiFactoryOperationsObserverToRepositoryAnchor",
    "fromObject": "FactoryStation",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiFactoryOperationsObserverToCanonicalParent",
    "fromObject": "FactoryStation",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "FleetTelemetryRecord": "entityId",
  "VisionDetection": "entityId",
  "DiagnosticFinding": "entityId",
  "ImprovementProposal": "entityId",
  "OpsHistoryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-factory-station": {
    "objectType": "FactoryStation",
    "primaryKey": "entityId"
  },
  "ingest-vision-detection": {
    "objectType": "VisionDetection",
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
  "archive-ops-history-entry": {
    "objectType": "OpsHistoryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
