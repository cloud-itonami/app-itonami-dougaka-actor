export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dougaka-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dougakaactorvideoproduction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDougakaActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dougaka Actor Video Production Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the autonomous short-video production pipeline of dougaka-actor, covering theme ideation, VideoLLM proposals, governor censorship decisions, append-only ledgers, and published video artif" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dougaka-actor-video-production-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ThemeProposal": "proposalId",
  "GovernorDecision": "decisionId",
  "VideoWorkOrder": "workOrderId",
  "ProducedVideo": "videoId",
  "PublicationRecord": "publicationId",
  "CadenceTick": "tickId"
} as const;
export const ACTION_BINDINGS = {
  "seal-theme-proposal": {
    "objectType": "ThemeProposal",
    "primaryKey": "proposalId"
  },
  "render-governor-verdict": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "dispatch-video-work-order": {
    "objectType": "VideoWorkOrder",
    "primaryKey": "workOrderId"
  },
  "commit-produced-video": {
    "objectType": "ProducedVideo",
    "primaryKey": "videoId"
  },
  "publish-video-record": {
    "objectType": "PublicationRecord",
    "primaryKey": "publicationId"
  },
  "fire-cadence-tick": {
    "objectType": "CadenceTick",
    "primaryKey": "tickId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
