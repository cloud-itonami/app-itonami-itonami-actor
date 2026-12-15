import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitImprovementProposal {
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
    proposalBody: {
      displayName: 'ProposalBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalTitle: {
      displayName: 'ProposalTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewedBy: {
      displayName: 'ReviewedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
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
   * Generates and submits a new improvement proposal for operator or Council review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalBody: ActionParam.PrimitiveType<'string'>;

    readonly proposalTitle: ActionParam.PrimitiveType<'string'>;

    readonly reviewedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates and submits a new improvement proposal for operator or Council review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitImprovementProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitImprovementProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates and submits a new improvement proposal for operator or Council review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalBody
 * @param {ActionParam.PrimitiveType<"string">} proposalTitle
 * @param {ActionParam.PrimitiveType<"string">} [reviewedBy]
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitImprovementProposal extends ActionDefinition<submitImprovementProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitImprovementProposal';
    description: 'Generates and submits a new improvement proposal for operator or Council review.';
    displayName: 'Submit Improvement Proposal';
    modifiedEntities: {
      ImprovementProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitImprovementProposal.ParamsDefinition;
    rid: 'ri.action.submit-improvement-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-improvement-proposal';

    signatures: submitImprovementProposal.Signatures;
  };
  apiName: 'submitImprovementProposal';
  type: 'action';
  unsanitizedApiName: 'submit-improvement-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitImprovementProposal: submitImprovementProposal = {
  apiName: 'submitImprovementProposal',
  type: 'action',
  unsanitizedApiName: 'submit-improvement-proposal',
  osdkMetadata: $osdkMetadata,
};
