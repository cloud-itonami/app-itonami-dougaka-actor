import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitProducedVideo {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ledgerCommitted: {
      displayName: 'LedgerCommitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    producedAt: {
      displayName: 'ProducedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolution: {
      displayName: 'Resolution';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    videoId: {
      displayName: 'VideoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    videoTitle: {
      displayName: 'VideoTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workOrderId: {
      displayName: 'WorkOrderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Commits a produced video artifact to the append-only ledger for publication eligibility.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerCommitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly producedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolution: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly videoId: ActionParam.PrimitiveType<'string'>;

    readonly videoTitle: ActionParam.PrimitiveType<'string'>;

    readonly workOrderId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commits a produced video artifact to the append-only ledger for publication eligibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitProducedVideo.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitProducedVideo.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commits a produced video artifact to the append-only ledger for publication eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationSeconds
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [ledgerCommitted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [producedAt]
 * @param {ActionParam.PrimitiveType<"string">} resolution
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} videoId
 * @param {ActionParam.PrimitiveType<"string">} videoTitle
 * @param {ActionParam.PrimitiveType<"string">} [workOrderId]
 */
export interface commitProducedVideo extends ActionDefinition<commitProducedVideo.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitProducedVideo';
    description: 'Commits a produced video artifact to the append-only ledger for publication eligibility.';
    displayName: 'Commit Produced Video';
    modifiedEntities: {
      ProducedVideo: {
        created: true;
        modified: false;
      };
    };
    parameters: commitProducedVideo.ParamsDefinition;
    rid: 'ri.action.commit-produced-video';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-produced-video';

    signatures: commitProducedVideo.Signatures;
  };
  apiName: 'commitProducedVideo';
  type: 'action';
  unsanitizedApiName: 'commit-produced-video';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitProducedVideo: commitProducedVideo = {
  apiName: 'commitProducedVideo',
  type: 'action',
  unsanitizedApiName: 'commit-produced-video',
  osdkMetadata: $osdkMetadata,
};
