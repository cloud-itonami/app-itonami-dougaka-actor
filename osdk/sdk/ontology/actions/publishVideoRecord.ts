import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishVideoRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorIdentity: {
      displayName: 'ActorIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cadenceActive: {
      displayName: 'CadenceActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    publicationChannel: {
      displayName: 'PublicationChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Records the publication of a committed video through the app-aozora embed-video pathway.
   */
  export interface Params {
    readonly actorIdentity: ActionParam.PrimitiveType<'string'>;

    readonly cadenceActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publicationChannel: ActionParam.PrimitiveType<'string'>;

    readonly publicationId: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly videoId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the publication of a committed video through the app-aozora embed-video pathway.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishVideoRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishVideoRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the publication of a committed video through the app-aozora embed-video pathway.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorIdentity
 * @param {ActionParam.PrimitiveType<"boolean">} [cadenceActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} publicationChannel
 * @param {ActionParam.PrimitiveType<"string">} publicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [videoId]
 */
export interface publishVideoRecord extends ActionDefinition<publishVideoRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishVideoRecord';
    description: 'Records the publication of a committed video through the app-aozora embed-video pathway.';
    displayName: 'Publish Video Record';
    modifiedEntities: {
      PublicationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishVideoRecord.ParamsDefinition;
    rid: 'ri.action.publish-video-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-video-record';

    signatures: publishVideoRecord.Signatures;
  };
  apiName: 'publishVideoRecord';
  type: 'action';
  unsanitizedApiName: 'publish-video-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishVideoRecord: publishVideoRecord = {
  apiName: 'publishVideoRecord',
  type: 'action',
  unsanitizedApiName: 'publish-video-record',
  osdkMetadata: $osdkMetadata,
};
