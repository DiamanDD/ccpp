export type QueryParamsType = {
  utm_partner_id: string;
  utm_product_id: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  deeplink: string;
};
type Camelize<T extends string> = T extends `${infer A}_${infer B}` ? `${A}${Camelize<Capitalize<B>>}` : T;

export type CamelizeKeys<T extends object> = {
  [key in keyof T as key extends string ? Camelize<key> : key]: T[key];
};

export type CamelizeQueryParamsType = CamelizeKeys<QueryParamsType>;

export enum QuestionnaireStatus {
  SALE_POINT = 'SALE_POINT',
  COURIER = 'COURIER',
}
export enum ApplicationStatus {
  CREATED = 'CREATED',
  DRAFT = 'DRAFT',
  NO_OFFER = 'NO_OFFER',
  DECLINE = 'DECLINE',
  CLIENT_DECLINE = 'CLIENT_DECLINE',
  FAILED = 'FAILED',
  OVERDUE = 'OVERDUE',
  DONE = 'DONE',
}

export type DeliveryStatus = QuestionnaireStatus.COURIER | QuestionnaireStatus.SALE_POINT;

export enum FrontStatus {
  REDIRECT_AC = 'REDIRECT_AC',
  CITY = 'CITY',
  FINAL = 'FINAL',
  END = 'END',
  STOP_LIST = 'STOP_LIST',
  REDIRECT_REACT = 'REDIRECT_REACT',
  REDIRECT_REACT_NO_OFFER = 'REDIRECT_REACT_NO_OFFER',
  REDIRECT_REACT_OFFER = 'REDIRECT_REACT_OFFER',
  REDIRECT_REACT_NO_OFFER_SHORT = 'REDIRECT_REACT_NO_OFFER_SHORT',
  REDIRECT_AC_SHORT = 'REDIRECT_AC_SHORT',
  WAITING_FINAL_STATUS = 'WAIT_COURIER_STATUS',
 UPDATE_STATUS = 'UPDATE_STATUS',
}

export enum ClientType {
  NTB = 'NTB',
  NTP = 'NTP',
}

export interface DeliveryInfo {
  address?: string;
  deliveryDate?: string;
  timeInterval?: string;
}

export const enum ErrorType {
  RETRY = 'RETRY',
}

export interface VacuumErrorType {
  errors: [
    {
      code: string;
      type: ErrorType;
      message: string;
    },
  ];
}

export enum CurrencyType {
  RUB = 'RUB',
}

export enum EventType {
  START = 'START',
  DELIVERY_POINT_SELECTED_V2 = 'DELIVERY_POINT_SELECTED_2',
  REDIRECTED = 'REDIRECTED',
  SHORT = 'SHORT',
  FINAL = 'FINAL',
}
