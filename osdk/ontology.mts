import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFactoryStation = defineObject({
  apiName: "FactoryStation",
  displayName: "Factory Station",
  pluralDisplayName: "Factory Stations",
  description: "A registered production station or line within the Tamaki organism's factory network, observed but never actuated by Itonami.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    lineName: str(),
    isicCode: str(),
    active: bool(),
    registeredAt: ts(),
    lastObservedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetTelemetryRecord = defineObject({
  apiName: "FleetTelemetryRecord",
  displayName: "Fleet Telemetry Record",
  pluralDisplayName: "Fleet Telemetry Records",
  description: "A single telemetry data point ingested from a factory station, representing sensor or MES readings at a point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ingestedAt: ts(),
    sensorId: str(),
    metricValue: dbl(),
    metricUnit: str(),
    isAnomalous: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVisionDetection = defineObject({
  apiName: "VisionDetection",
  displayName: "Vision Detection",
  pluralDisplayName: "Vision Detections",
  description: "A detection event produced by the vision pipeline, identifying anomalies, defects, or notable events at a factory station.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    detectedAt: ts(),
    confidence: dbl(),
    detectionClass: str(),
    imageRef: str(),
    reviewed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticFinding = defineObject({
  apiName: "DiagnosticFinding",
  displayName: "Diagnostic Finding",
  pluralDisplayName: "Diagnostic Findings",
  description: "An analytical finding produced by Itonami's analyze pipeline, synthesizing telemetry and vision data into an actionable observation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingCode: str(),
    severity: str(),
    narrative: str(),
    emittedAt: ts(),
    requiresCouncilApproval: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImprovementProposal = defineObject({
  apiName: "ImprovementProposal",
  displayName: "Improvement Proposal",
  pluralDisplayName: "Improvement Proposals",
  description: "A recommendation for operational improvement generated by Itonami, routed to a human operator or Council for review — never directly to PLC, SCADA, or safety interlocks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalTitle: str(),
    rationale: str(),
    estimatedImpact: dbl(),
    submittedAt: ts(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOpsHistoryEntry = defineObject({
  apiName: "OpsHistoryEntry",
  displayName: "Ops History Entry",
  pluralDisplayName: "Ops History Entrys",
  description: "An immutable audit record of an operational event, decision, or state transition within the Itonami observation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorDid: str(),
    occurredAt: ts(),
    payloadDigest: str(),
    immutable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStationHasTelemetry = defineLink({
  apiName: "stationHasTelemetry",
  one: {
    object: objFactoryStation,
    metadata: {
      apiName: "telemetryRecords",
      displayName: "telemetryRecords",
      pluralDisplayName: "telemetryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetTelemetryRecord,
    metadata: {
      apiName: "station",
      displayName: "station",
      pluralDisplayName: "station",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStationHasVisionDetection = defineLink({
  apiName: "stationHasVisionDetection",
  one: {
    object: objFactoryStation,
    metadata: {
      apiName: "visionDetections",
      displayName: "visionDetections",
      pluralDisplayName: "visionDetections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVisionDetection,
    metadata: {
      apiName: "station",
      displayName: "station",
      pluralDisplayName: "station",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFindingReferencesStation = defineLink({
  apiName: "findingReferencesStation",
  one: {
    object: objDiagnosticFinding,
    metadata: {
      apiName: "referencedStations",
      displayName: "referencedStations",
      pluralDisplayName: "referencedStations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryStation,
    metadata: {
      apiName: "finding",
      displayName: "finding",
      pluralDisplayName: "finding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFindingYieldsProposal = defineLink({
  apiName: "findingYieldsProposal",
  one: {
    object: objDiagnosticFinding,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImprovementProposal,
    metadata: {
      apiName: "sourceFinding",
      displayName: "sourceFinding",
      pluralDisplayName: "sourceFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalArchivedInHistory = defineLink({
  apiName: "proposalArchivedInHistory",
  one: {
    object: objImprovementProposal,
    metadata: {
      apiName: "historyEntries",
      displayName: "historyEntries",
      pluralDisplayName: "historyEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOpsHistoryEntry,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiFactoryOperationsObserverToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiFactoryOperationsObserverGovernedRecords",
      displayName: "itonamiFactoryOperationsObserverGovernedRecords",
      pluralDisplayName: "itonamiFactoryOperationsObserverGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryStation,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiFactoryOperationsObserverToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiFactoryOperationsObserverDomainItems",
      displayName: "itonamiFactoryOperationsObserverDomainItems",
      pluralDisplayName: "itonamiFactoryOperationsObserverDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFactoryStation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFactoryStation = defineCreateObjectAction({
  objectType: objFactoryStation,
  apiName: "register-factory-station",
  displayName: "Register Factory Station",
  description: "Registers a new factory station or production line into the Itonami observation ontology for monitoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stationCode: reqStr(),
    lineName: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestVisionDetection = defineCreateObjectAction({
  objectType: objVisionDetection,
  apiName: "ingest-vision-detection",
  displayName: "Ingest Vision Detection",
  description: "Ingests a vision pipeline detection event, linking it to the relevant factory station for diagnostic analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    detectedAt: reqTs(),
    confidence: reqDbl(),
    detectionClass: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitDiagnosticFinding = defineCreateObjectAction({
  objectType: objDiagnosticFinding,
  apiName: "emit-diagnostic-finding",
  displayName: "Emit Diagnostic Finding",
  description: "Emits a new diagnostic finding synthesized from telemetry and vision data, gated by Council and operator approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    findingCode: reqStr(),
    severity: reqStr(),
    narrative: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitImprovementProposal = defineCreateObjectAction({
  objectType: objImprovementProposal,
  apiName: "submit-improvement-proposal",
  displayName: "Submit Improvement Proposal",
  description: "Submits an improvement proposal derived from a diagnostic finding, routed to human review or Council.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalTitle: reqStr(),
    rationale: reqStr(),
    estimatedImpact: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveOpsHistoryEntry = defineCreateObjectAction({
  objectType: objOpsHistoryEntry,
  apiName: "archive-ops-history-entry",
  displayName: "Archive Ops History Entry",
  description: "Archives an operational history entry, sealing it as immutable for audit and compliance purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorDid: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
