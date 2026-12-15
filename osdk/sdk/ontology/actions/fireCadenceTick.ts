import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fireCadenceTick {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executed: {
      displayName: 'Executed';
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
    loopPhase: {
      displayName: 'LoopPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledAt: {
      displayName: 'ScheduledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tickId: {
      displayName: 'TickId';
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
  };

  /**
   * Triggers a scheduled cadence tick to initiate the outer loop for video production.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executed: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loopPhase: ActionParam.PrimitiveType<'string'>;

    readonly scheduledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly tickId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a scheduled cadence tick to initiate the outer loop for video production.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fireCadenceTick.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fireCadenceTick.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a scheduled cadence tick to initiate the outer loop for video production.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} executed
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} loopPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledAt
 * @param {ActionParam.PrimitiveType<"string">} tickId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fireCadenceTick extends ActionDefinition<fireCadenceTick.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fireCadenceTick';
    description: 'Triggers a scheduled cadence tick to initiate the outer loop for video production.';
    displayName: 'Fire Cadence Tick';
    modifiedEntities: {
      CadenceTick: {
        created: true;
        modified: false;
      };
    };
    parameters: fireCadenceTick.ParamsDefinition;
    rid: 'ri.action.fire-cadence-tick';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fire-cadence-tick';

    signatures: fireCadenceTick.Signatures;
  };
  apiName: 'fireCadenceTick';
  type: 'action';
  unsanitizedApiName: 'fire-cadence-tick';
  osdkMetadata: typeof $osdkMetadata;
}

export const fireCadenceTick: fireCadenceTick = {
  apiName: 'fireCadenceTick',
  type: 'action',
  unsanitizedApiName: 'fire-cadence-tick',
  osdkMetadata: $osdkMetadata,
};
