import React, { createContext, type PropsWithChildren } from 'react';

export const LocaleContext = createContext<unknown>({});

export type LocaleStoreProviderProps = PropsWithChildren<{
  /**
   * Объект локали по умолчанию. Используется в случае отсутствия ответа от сервиса HCMS.
   */
  defaultLocale: Record<string, unknown>;
}>;

export const LocaleStoreProvider = (props: LocaleStoreProviderProps) => {
  const {
    children,
    defaultLocale,
  } = props;
//ToDo доработать когда запустим HCMS
  return <LocaleContext.Provider value={defaultLocale}>{children}</LocaleContext.Provider>;
};
