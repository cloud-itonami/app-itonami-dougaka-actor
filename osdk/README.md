<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-dougaka-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-actor-v1`
- **Display Name**: Dougaka Actor Video Pipeline
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `dougakaActorVideoPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `dougakaActorVideoPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ThemeProposal` (PK: `entityId`) — A VideoLLM-generated proposal for a short-video theme, sealed before governor review.
- `GovernorDecision` (PK: `entityId`) — The DougakaGovernor verdict on a theme proposal, either approved or rejected.
- `VideoWorkOrder` (PK: `entityId`) — An approved plan dispatched to the dougaka rendering engine for production.
- `ProducedVideo` (PK: `entityId`) — A rendered video artifact committed to the append-only ledger.
- `PublicationRecord` (PK: `entityId`) — An append-only record of a video published through the app-aozora embed pathway.
- `CadenceTick` (PK: `entityId`) — A scheduled tick event that triggers the outer loop for video production.
