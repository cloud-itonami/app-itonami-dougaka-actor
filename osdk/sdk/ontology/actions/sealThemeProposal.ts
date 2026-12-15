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
    genreCategory: {
      displayName: 'GenreCategory';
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
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sealed: {
      displayName: 'Sealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    themeTitle: {
      displayName: 'ThemeTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tickId: {
      displayName: 'TickId';
      multiplicity: false;
      nullable: true;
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
   * Seals a theme proposal and forwards it to DougakaGovernor for censorship review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly genreCategory: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly themeTitle: ActionParam.PrimitiveType<'string'>;

    readonly tickId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seals a theme proposal and forwards it to DougakaGovernor for censorship review.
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
 * Seals a theme proposal and forwards it to DougakaGovernor for censorship review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} genreCategory
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [sealed]
 * @param {ActionParam.PrimitiveType<"string">} themeTitle
 * @param {ActionParam.PrimitiveType<"string">} [tickId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealThemeProposal extends ActionDefinition<sealThemeProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealThemeProposal';
    description: 'Seals a theme proposal and forwards it to DougakaGovernor for censorship review.';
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
