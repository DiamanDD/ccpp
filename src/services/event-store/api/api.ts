import { CCPP_VACUUM_AGGREGATOR_MSA, instanceHTTP } from '@/shared';
import { type EventType } from '@/types';

export const vacuumEvent = <TPayload, TResponse = void>(event: EventType, payload: TPayload) =>
  instanceHTTP.post<TResponse>(`${CCPP_VACUUM_AGGREGATOR_MSA}/vacuum/v1/event/${event}`, payload);
