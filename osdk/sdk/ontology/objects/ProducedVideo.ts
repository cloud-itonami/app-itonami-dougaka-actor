import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VideoWorkOrder } from './VideoWorkOrder.js';
import type { PublicationRecord } from './PublicationRecord.js';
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

export namespace ProducedVideo {
  export type PropertyKeys =
    | 'createdAt'
    | 'durationSeconds'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ledgerCommitted'
    | 'producedAt'
    | 'resolution'
    | 'updatedAt'
    | 'validationDigest'
    | 'videoId'
    | 'videoTitle'
    | 'workOrderId';

  export interface Links {
    readonly publicationRecords: PublicationRecord.ObjectSet;
    readonly sourceWorkOrder: $SingleLinkAccessor<VideoWorkOrder>;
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
     *   display name: 'DurationSeconds'
     */
    readonly durationSeconds: $PropType['integer'] | undefined;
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
     *   display name: 'LedgerCommitted'
     */
    readonly ledgerCommitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProducedAt'
     */
    readonly producedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Resolution'
     */
    readonly resolution: $PropType['string'] | undefined;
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
     *   display name: 'VideoId'
     */
    readonly videoId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VideoTitle'
     */
    readonly videoTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkOrderId'
     */
    readonly workOrderId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProducedVideo, ProducedVideo.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProducedVideo.Props = keyof ProducedVideo.Props,
  > = $Osdk.Instance<ProducedVideo, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProducedVideo.Props = keyof ProducedVideo.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProducedVideo extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProducedVideo';
  primaryKeyApiName: 'videoId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProducedVideo.ObjectSet;
    props: ProducedVideo.Props;
    linksType: ProducedVideo.Links;
    strictProps: ProducedVideo.StrictProps;
    requiredProps: 'videoId';
    apiName: 'ProducedVideo';
    description: 'A completed video artifact stored in the append-only ledger, ready for publication through the app-aozora embed-video pathway.';
    displayName: 'Produced Video Artifact';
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
      publicationRecords: $ObjectMetadata.Link<PublicationRecord, true>;
      sourceWorkOrder: $ObjectMetadata.Link<VideoWorkOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'videoId';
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
       *   display name: 'DurationSeconds'
       */
      durationSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'LedgerCommitted'
       */
      ledgerCommitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProducedAt'
       */
      producedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Resolution'
       */
      resolution: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VideoId'
       */
      videoId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VideoTitle'
       */
      videoTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkOrderId'
       */
      workOrderId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProducedVideo';
    status: 'ACTIVE';
    titleProperty: 'videoId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProducedVideo = {
  type: 'object',
  apiName: 'ProducedVideo',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'videoId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProducedVideo',
  },
} satisfies ProducedVideo & { internalDoNotUseMetadata: { rid: string } } as ProducedVideo;
