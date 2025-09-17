import React, { createContext, type PropsWithChildren } from 'react';

import { DEFAULT_DELIMITER, DEFAULT_STREAM } from './constants/common';
import { getDefaultProduct } from './constants/common';
import { useMfMountMetric } from './utils/useMfMountMetric';

const DEFAULT_ANALYTICS_PROPS = {
  isLite: true,
  product: '',
  delimeter: DEFAULT_DELIMITER,
  stream: DEFAULT_STREAM,
  referrer: undefined,
  withMfMountMetric: false,
};
export const AnalyticsContext = createContext<AnalyticsProviderProps>(DEFAULT_ANALYTICS_PROPS);

type AnalyticsProviderProps = {
  isLite: boolean;
  /**
   * Стрим
   */
  stream?: string;
  /**
   * Строковое значение пути до выбранного продукта
   */
  productPath?: string;
  /**
   * Выбранный клиентом продукт
   */
  product: string;
  /**
   * Разделитель блоков для ключ астром метрики
   */
  delimeter?: string;
  /**
   * Общий источник переходов на страницу для отправки события просмотра в случае серверной навигации
   */
  referrer?: string;
  /**
   * Флаг отправки метрики старта МФ при инициализации процесса
   */
  withMfMountMetric?: boolean;
};

/**
 * Провайдер для хранения констант продукта для работы метрики
 *
 */
export const AnalyticsProvider = (props: PropsWithChildren<AnalyticsProviderProps>) => {
  const { children, withMfMountMetric, ...value } = props;

  const contextValue = {
    ...DEFAULT_ANALYTICS_PROPS,
    productPath: getDefaultProduct(props.isLite),
    ...value,
  };

  useMfMountMetric({
    productPath: contextValue.productPath,
    delimeter: contextValue.delimeter,
    stream: contextValue.stream,
    needSend: withMfMountMetric,
  });

  return <AnalyticsContext.Provider value={contextValue}>{children}</AnalyticsContext.Provider>;
};
