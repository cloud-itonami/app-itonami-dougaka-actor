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
  description: "Common governed interface for cloud-itonami/app-itonami-dougaka-actor under ADR-2608130100 and ADR-0093.",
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

export const objThemeProposal = defineObject({
  apiName: "ThemeProposal",
  displayName: "Theme Proposal",
  pluralDisplayName: "Theme Proposals",
  description: "A theme or concept proposed by VideoLLM as a candidate for short-video production, covering street-walk, life-hack, observation, or mini-documentary genres.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    themeTitle: str(),
    genreCategory: str(),
    proposedAt: ts(),
    sealed: bool(),
    tickId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A censorship and approval decision made by DougakaGovernor on a theme proposal, resulting in commit, hold, or hard-reject outcomes.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    verdict: str(),
    rationale: str(),
    decidedAt: ts(),
    cleanScore: dbl(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVideoWorkOrder = defineObject({
  apiName: "VideoWorkOrder",
  displayName: "Video Work Order",
  pluralDisplayName: "Video Work Orders",
  description: "An approved production work order dispatched to the dougaka pipeline engine for video generation, containing shot-list and design specifications.",
  primaryKeyPropertyApiName: "workOrderId",
  titlePropertyApiName: "workOrderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    workOrderId: str(),
    shotListSpec: str(),
    targetResolution: str(),
    targetDurationSeconds: int(),
    dispatchedAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProducedVideo = defineObject({
  apiName: "ProducedVideo",
  displayName: "Produced Video Artifact",
  pluralDisplayName: "Produced Video Artifacts",
  description: "A completed video artifact stored in the append-only ledger, ready for publication through the app-aozora embed-video pathway.",
  primaryKeyPropertyApiName: "videoId",
  titlePropertyApiName: "videoId",
  implementsInterfaces: interfaceMapping,
  properties: {
    videoId: str(),
    videoTitle: str(),
    durationSeconds: int(),
    resolution: str(),
    producedAt: ts(),
    ledgerCommitted: bool(),
    workOrderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "A record of a video being published through the app-aozora /videos pathway, tracking publication status and scheduling.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    publishedAt: ts(),
    publicationChannel: str(),
    actorIdentity: str(),
    cadenceActive: bool(),
    videoId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCadenceTick = defineObject({
  apiName: "CadenceTick",
  displayName: "Cadence Tick",
  pluralDisplayName: "Cadence Ticks",
  description: "A scheduled cadence tick event that triggers the outer loop for video production, driving the four-layer pipeline architecture.",
  primaryKeyPropertyApiName: "tickId",
  titlePropertyApiName: "tickId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tickId: str(),
    scheduledAt: ts(),
    loopPhase: str(),
    executed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkThemeProposalGovernorDecision = defineLink({
  apiName: "themeProposalGovernorDecision",
  one: {
    object: objThemeProposal,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "sourceProposal",
      displayName: "sourceProposal",
      pluralDisplayName: "sourceProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkGovernorDecisionVideoWorkOrder = defineLink({
  apiName: "governorDecisionVideoWorkOrder",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "workOrders",
      displayName: "workOrders",
      pluralDisplayName: "workOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVideoWorkOrder,
    metadata: {
      apiName: "approvalDecision",
      displayName: "approvalDecision",
      pluralDisplayName: "approvalDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkVideoWorkOrderProducedVideo = defineLink({
  apiName: "videoWorkOrderProducedVideo",
  one: {
    object: objVideoWorkOrder,
    metadata: {
      apiName: "producedVideos",
      displayName: "producedVideos",
      pluralDisplayName: "producedVideos",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProducedVideo,
    metadata: {
      apiName: "sourceWorkOrder",
      displayName: "sourceWorkOrder",
      pluralDisplayName: "sourceWorkOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workOrderId",
});

export const linkProducedVideoPublicationRecord = defineLink({
  apiName: "producedVideoPublicationRecord",
  one: {
    object: objProducedVideo,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "sourceVideo",
      displayName: "sourceVideo",
      pluralDisplayName: "sourceVideo",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "videoId",
});

export const linkCadenceTickThemeProposal = defineLink({
  apiName: "cadenceTickThemeProposal",
  one: {
    object: objCadenceTick,
    metadata: {
      apiName: "triggeredProposals",
      displayName: "triggeredProposals",
      pluralDisplayName: "triggeredProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThemeProposal,
    metadata: {
      apiName: "triggeringTick",
      displayName: "triggeringTick",
      pluralDisplayName: "triggeringTick",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tickId",
});

export const actionSealThemeProposal = defineCreateObjectAction({
  objectType: objThemeProposal,
  apiName: "seal-theme-proposal",
  displayName: "Seal Theme Proposal",
  description: "Seals a theme proposal and forwards it to DougakaGovernor for censorship review.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    themeTitle: reqStr(),
    genreCategory: reqStr(),
    proposedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorVerdict = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-verdict",
  displayName: "Render Governor Verdict",
  description: "Records the governor's censorship verdict (commit, hold, or hard-reject) on a theme proposal.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    verdict: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchVideoWorkOrder = defineCreateObjectAction({
  objectType: objVideoWorkOrder,
  apiName: "dispatch-video-work-order",
  displayName: "Dispatch Video Work Order",
  description: "Creates and dispatches a video work order to the dougaka pipeline engine for an approved proposal.",
  status: "active",
  parameterConfiguration: {
    workOrderId: reqStr(),
    shotListSpec: reqStr(),
    targetResolution: reqStr(),
    targetDurationSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitProducedVideo = defineCreateObjectAction({
  objectType: objProducedVideo,
  apiName: "commit-produced-video",
  displayName: "Commit Produced Video",
  description: "Commits a produced video artifact to the append-only ledger for publication eligibility.",
  status: "active",
  parameterConfiguration: {
    videoId: reqStr(),
    videoTitle: reqStr(),
    durationSeconds: reqInt(),
    resolution: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishVideoRecord = defineCreateObjectAction({
  objectType: objPublicationRecord,
  apiName: "publish-video-record",
  displayName: "Publish Video Record",
  description: "Records the publication of a committed video through the app-aozora embed-video pathway.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publishedAt: reqTs(),
    publicationChannel: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFireCadenceTick = defineCreateObjectAction({
  objectType: objCadenceTick,
  apiName: "fire-cadence-tick",
  displayName: "Fire Cadence Tick",
  description: "Triggers a scheduled cadence tick to initiate the outer loop for video production.",
  status: "active",
  parameterConfiguration: {
    tickId: reqStr(),
    scheduledAt: reqTs(),
    loopPhase: reqStr(),
    executed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
