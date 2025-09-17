import { useCallback } from 'react';

import { analytics, dtrumInstantAction, TargetServices } from '@/shared';

import { getDtrumSendLayout, getYmSendLayout, getDtrumViewLayout, getYmViewLayout } from './layout';
import { useAnalyticsProviderValue } from './useAnalyticsProviderValue';
import { type PagesType } from '../constants';
import { type SendArgumentsType, type ViewArgumentsType } from '../types';

const ym = analytics.getTarget(TargetServices.YM);

const isDevelopment = process.env.NODE_ENV === 'development';

export const usePageMetric = (page: PagesType) => {
  const contextValue = useAnalyticsProviderValue();

  /**
   * Метод отправки send метрики яндекс и ключ-астром
   */
  const sendMetric = useCallback(({ target, action, actionType, value }: SendArgumentsType) => {
    const dtrumSendLayout = getDtrumSendLayout(
      {
        value,
        page,
        action,
        target,
        actionType,
      },
      contextValue,
    );
    const ymSendLayout = getYmSendLayout(
      {
        target,
        actionType,
        page,
        eventName: action,
        value,
      },
      contextValue,
    );

    if (isDevelopment) {
      // eslint-disable-next-line no-console
      console.log(`Отправлена метрика dtrum`, dtrumSendLayout);
      console.log(`Отправлена метрика ym reachGoal`, ymSendLayout);
      return;
    }

    dtrumInstantAction(dtrumSendLayout);
    ym?.send(ymSendLayout);
  }, []);

  // Метод отправки view метрики яндекс и ключ-астром
  const sendViewMetric = useCallback(({ target, url, referrer }: ViewArgumentsType) => {
    const dtrumViewActionName = getDtrumViewLayout({ page, target }, contextValue);
    const ymViewLayout = getYmViewLayout({ page, target, referrer }, contextValue);

    dtrumInstantAction(dtrumViewActionName);
    ym?.hit(url, ymViewLayout);
    if (isDevelopment) {
      // eslint-disable-next-line no-console
      console.log(`Отправлена метрика dtrum`, dtrumViewActionName);
      console.log(`Отправлена метрика ym reachGoal`, ymViewLayout);
    }
  }, []);

  return { sendViewMetric, sendMetric };
};
