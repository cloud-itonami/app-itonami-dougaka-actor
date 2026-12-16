export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dougaka-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dougakaactorvideopipeline" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDougakaActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dougaka Actor Video Pipeline" as const;
export const ONTOLOGY_SUMMARY = "Autonomous short-video production ontology covering theme proposal, governor adjudication, work-order dispatch, rendering, and publication for the dougaka-actor system." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "dougakaActorVideoPipelineToRepositoryAnchor",
    "fromObject": "ThemeProposal",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "dougakaActorVideoPipelineToCanonicalParent",
    "fromObject": "ThemeProposal",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
export const SDK_PACKAGE_NAME = "@itonami/dougaka-actor-video-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ThemeProposal": "entityId",
  "GovernorDecision": "entityId",
  "VideoWorkOrder": "entityId",
  "ProducedVideo": "entityId",
  "PublicationRecord": "entityId",
  "CadenceTick": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seal-theme-proposal": {
    "objectType": "ThemeProposal",
    "primaryKey": "entityId"
  },
  "render-governor-verdict": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "dispatch-video-work-order": {
    "objectType": "VideoWorkOrder",
    "primaryKey": "entityId"
  },
  "commit-produced-video": {
    "objectType": "ProducedVideo",
    "primaryKey": "entityId"
  },
  "publish-video-record": {
    "objectType": "PublicationRecord",
    "primaryKey": "entityId"
  },
  "fire-cadence-tick": {
    "objectType": "CadenceTick",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
