import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type { ProducedVideo } from './ProducedVideo.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VideoWorkOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'decisionId'
    | 'dispatchedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'shotListSpec'
    | 'targetDurationSeconds'
    | 'targetResolution'
    | 'updatedAt'
    | 'validationDigest'
    | 'workOrderId';

  export interface Links {
    readonly approvalDecision: $SingleLinkAccessor<GovernorDecision>;
    readonly producedVideos: ProducedVideo.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShotListSpec'
     */
    readonly shotListSpec: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetDurationSeconds'
     */
    readonly targetDurationSeconds: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetResolution'
     */
    readonly targetResolution: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkOrderId'
     */
    readonly workOrderId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VideoWorkOrder, VideoWorkOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VideoWorkOrder.Props = keyof VideoWorkOrder.Props,
  > = $Osdk.Instance<VideoWorkOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VideoWorkOrder.Props = keyof VideoWorkOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VideoWorkOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VideoWorkOrder';
  primaryKeyApiName: 'workOrderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VideoWorkOrder.ObjectSet;
    props: VideoWorkOrder.Props;
    linksType: VideoWorkOrder.Links;
    strictProps: VideoWorkOrder.StrictProps;
    requiredProps: 'workOrderId';
    apiName: 'VideoWorkOrder';
    description: 'An approved production work order dispatched to the dougaka pipeline engine for video generation, containing shot-list and design specifications.';
    displayName: 'Video Work Order';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      approvalDecision: $ObjectMetadata.Link<GovernorDecision, false>;
      producedVideos: $ObjectMetadata.Link<ProducedVideo, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'workOrderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShotListSpec'
       */
      shotListSpec: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetDurationSeconds'
       */
      targetDurationSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetResolution'
       */
      targetResolution: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkOrderId'
       */
      workOrderId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.VideoWorkOrder';
    status: 'ACTIVE';
    titleProperty: 'workOrderId';
    type: 'object';
    visibility: undefined;
  };
}

export const VideoWorkOrder = {
  type: 'object',
  apiName: 'VideoWorkOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'workOrderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VideoWorkOrder',
  },
} satisfies VideoWorkOrder & { internalDoNotUseMetadata: { rid: string } } as VideoWorkOrder;
