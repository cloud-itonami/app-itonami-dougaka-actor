import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealThemeProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sealed: {
      displayName: 'Sealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shotListDraft: {
      displayName: 'ShotListDraft';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    themeCategory: {
      displayName: 'ThemeCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    themeTitle: {
      displayName: 'ThemeTitle';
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
   * Marks a VideoLLM-generated theme proposal as sealed, making it eligible for governor review.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shotListDraft: ActionParam.PrimitiveType<'string'>;

    readonly themeCategory: ActionParam.PrimitiveType<'string'>;

    readonly themeTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a VideoLLM-generated theme proposal as sealed, making it eligible for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealThemeProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealThemeProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a VideoLLM-generated theme proposal as sealed, making it eligible for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [sealed]
 * @param {ActionParam.PrimitiveType<"string">} shotListDraft
 * @param {ActionParam.PrimitiveType<"string">} themeCategory
 * @param {ActionParam.PrimitiveType<"string">} themeTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealThemeProposal extends ActionDefinition<sealThemeProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealThemeProposal';
    description: 'Marks a VideoLLM-generated theme proposal as sealed, making it eligible for governor review.';
    displayName: 'Seal Theme Proposal';
    modifiedEntities: {
      ThemeProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: sealThemeProposal.ParamsDefinition;
    rid: 'ri.action.seal-theme-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-theme-proposal';

    signatures: sealThemeProposal.Signatures;
  };
  apiName: 'sealThemeProposal';
  type: 'action';
  unsanitizedApiName: 'seal-theme-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealThemeProposal: sealThemeProposal = {
  apiName: 'sealThemeProposal',
  type: 'action',
  unsanitizedApiName: 'seal-theme-proposal',
  osdkMetadata: $osdkMetadata,
};
