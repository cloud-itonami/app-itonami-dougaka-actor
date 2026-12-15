import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ThemeProposal } from './ThemeProposal.js';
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

export namespace CadenceTick {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executed'
    | 'executionMode'
    | 'governanceStatus'
    | 'loopPhase'
    | 'scheduledAt'
    | 'tickId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly triggeredProposals: ThemeProposal.ObjectSet;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Executed'
     */
    readonly executed: $PropType['boolean'] | undefined;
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
     *   display name: 'LoopPhase'
     */
    readonly loopPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledAt'
     */
    readonly scheduledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TickId'
     */
    readonly tickId: $PropType['string'];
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CadenceTick, CadenceTick.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CadenceTick.Props = keyof CadenceTick.Props,
  > = $Osdk.Instance<CadenceTick, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CadenceTick.Props = keyof CadenceTick.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CadenceTick extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CadenceTick';
  primaryKeyApiName: 'tickId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CadenceTick.ObjectSet;
    props: CadenceTick.Props;
    linksType: CadenceTick.Links;
    strictProps: CadenceTick.StrictProps;
    requiredProps: 'tickId';
    apiName: 'CadenceTick';
    description: 'A scheduled cadence tick event that triggers the outer loop for video production, driving the four-layer pipeline architecture.';
    displayName: 'Cadence Tick';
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
      triggeredProposals: $ObjectMetadata.Link<ThemeProposal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tickId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Executed'
       */
      executed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'LoopPhase'
       */
      loopPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledAt'
       */
      scheduledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TickId'
       */
      tickId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    };
    rid: 'ri.CadenceTick';
    status: 'ACTIVE';
    titleProperty: 'tickId';
    type: 'object';
    visibility: undefined;
  };
}

export const CadenceTick = {
  type: 'object',
  apiName: 'CadenceTick',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tickId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CadenceTick',
  },
} satisfies CadenceTick & { internalDoNotUseMetadata: { rid: string } } as CadenceTick;
