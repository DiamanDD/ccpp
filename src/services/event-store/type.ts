import {
  type ApplicationStatus,
  type CamelizeQueryParamsType,
  type ClientType,
  type CurrencyType,
  type DeliveryStatus,
  type EventType,
  type FrontStatus,
} from '@/types';

export interface VacuumEventPayload<Payload> {
  id: string;
  payload: Payload;
}

interface Courier {
  state?: string;
  visitId?: string;
  address?: string;
  date?: string;
  interval?: string;
}

export interface FinalPayload {
  delivery: {
    type: DeliveryStatus;
    courier?: Courier;
  };
}

export interface StartPayload {
  partnerId?: string;
  productId?: string;
  yandexId?: string;
  url?: string;
  clientType: ClientType;
  utmMarks: CamelizeQueryParamsType;
}

export interface DeliveryPointSelectedPayload {
  delivery: {
    type: DeliveryStatus;
    courier?: Courier;
  };
}

export interface VacuumResponse<Response> {
  metadata: {
    event: EventType;
    frontStatus: FrontStatus;
    conflictType: null;
  };
  payload: Response;
}

export interface FinalResponse {
  vacuumApplication: {
    id: string;
    status: ApplicationStatus;
    delivery: {
      type: DeliveryStatus;
      courier: {
        state: string;
      };
    };
  };
}

export interface OfferType {
  offerId: string;
  endDate: string;
  amount: number;
  currency: CurrencyType;
}

export interface StartResponse {
  vacuumApplication: {
    id: string;
    product: string;
    offer?: OfferType;
    status: ApplicationStatus;
    utmMarks?: CamelizeQueryParamsType | null;
  };
}

export interface DeliveryPointSelectedResponse {
  vacuumApplication: {
    id: string;
    delivery: {
      type: DeliveryStatus;
      courier?: {
        visitId?: string;
        address?: string;
        date: string;
        interval?: string;
      };
    };
    status: ApplicationStatus;
  };
}

export interface RedirectedPayload {
  state: FrontStatus.REDIRECT_REACT | 'LEAVE' | FrontStatus.REDIRECT_AC;
}
