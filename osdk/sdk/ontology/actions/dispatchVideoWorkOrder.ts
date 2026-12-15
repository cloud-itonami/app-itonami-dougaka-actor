import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchVideoWorkOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
    shotListSpec: {
      displayName: 'ShotListSpec';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetDurationSeconds: {
      displayName: 'TargetDurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    targetResolution: {
      displayName: 'TargetResolution';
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
    workOrderId: {
      displayName: 'WorkOrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates and dispatches a video work order to the dougaka pipeline engine for an approved proposal.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly shotListSpec: ActionParam.PrimitiveType<'string'>;

    readonly targetDurationSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly targetResolution: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workOrderId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and dispatches a video work order to the dougaka pipeline engine for an approved proposal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchVideoWorkOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchVideoWorkOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and dispatches a video work order to the dougaka pipeline engine for an approved proposal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} shotListSpec
 * @param {ActionParam.PrimitiveType<"integer">} targetDurationSeconds
 * @param {ActionParam.PrimitiveType<"string">} targetResolution
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workOrderId
 */
export interface dispatchVideoWorkOrder extends ActionDefinition<dispatchVideoWorkOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchVideoWorkOrder';
    description: 'Creates and dispatches a video work order to the dougaka pipeline engine for an approved proposal.';
    displayName: 'Dispatch Video Work Order';
    modifiedEntities: {
      VideoWorkOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchVideoWorkOrder.ParamsDefinition;
    rid: 'ri.action.dispatch-video-work-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-video-work-order';

    signatures: dispatchVideoWorkOrder.Signatures;
  };
  apiName: 'dispatchVideoWorkOrder';
  type: 'action';
  unsanitizedApiName: 'dispatch-video-work-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchVideoWorkOrder: dispatchVideoWorkOrder = {
  apiName: 'dispatchVideoWorkOrder',
  type: 'action',
  unsanitizedApiName: 'dispatch-video-work-order',
  osdkMetadata: $osdkMetadata,
};
