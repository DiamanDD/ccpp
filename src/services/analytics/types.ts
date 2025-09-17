export type YmSendLayoutType = {
  page: string;
  target: string;
  actionType: string;
  eventName: string;
  value?: string;
};

export type YmViewLayoutType = {
  page: string;
  target: string;
  referrer?: string;
};

export type DtrumSendLayoutType = {
  page: string;
  target: string;
  action?: string;
  actionType?: string;
  value?: string;
  error?: string;
};

export type DtrumViewLayoutType = Omit<DtrumSendLayoutType, 'action'>;

export type SendArgumentsType = { target: string; action: string; actionType: string; value?: string };

export type ViewArgumentsType = { target: string; url: string; referrer?: string };
