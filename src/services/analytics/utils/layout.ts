import compact from 'lodash/compact';

import { type AnalyticsAction } from '@/shared';

import { type useAnalyticsProviderValue } from './useAnalyticsProviderValue';
import { ANALYTICS_ACTION_TYPES } from '../constants/actionTypes';
import { ADDITIONAL_VIEW_PARAMS_ACTION } from '../constants/common';
import {
  type DtrumSendLayoutType,
  type DtrumViewLayoutType,
  type YmSendLayoutType,
  type YmViewLayoutType,
} from '../types';

type ContextValueType = ReturnType<typeof useAnalyticsProviderValue>;

export const getYmSendLayout = (params: YmSendLayoutType, contextValue: ContextValueType): AnalyticsAction => {
  const { stream, productPath, product } = contextValue;
  const { target, page, eventName, value, actionType } = params;

  const concatAction = `Событие ${target} ${eventName}`;
  const lastProperty = value
    ? {
        [product]: value,
      }
    : product;

  return {
    target: `${target}_${product}`,
    stream,
    product: productPath,
    [stream]: {
      [productPath]: {
        [actionType]: {
          [page]: {
            [concatAction]: lastProperty,
          },
        },
      },
    },
  };
};

export const getYmViewLayout = (params: YmViewLayoutType, contextValue: ContextValueType) => {
  const { stream, productPath, product, delimeter, referrer: defaultReferrer } = contextValue;

  const { page, target, referrer } = params;

  const concatTarget = `Событие ${target}`;
  const concatAction = `${concatTarget} ${ADDITIONAL_VIEW_PARAMS_ACTION}`;

  return {
    title: [stream, productPath, ANALYTICS_ACTION_TYPES.VIEW_SCREEN, page, concatTarget].join(delimeter),
    referrer: referrer || defaultReferrer,
    params: {
      [stream]: {
        [productPath]: {
          [ANALYTICS_ACTION_TYPES.VIEW_SCREEN]: {
            [page]: {
              [concatAction]: product,
            },
          },
        },
      },
    },
  };
};

export const getDtrumSendLayout = (params: DtrumSendLayoutType, contextValue: ContextValueType) => {
  const { stream, productPath, delimeter, product } = contextValue;
  const { page, target, action, actionType, value } = params;

  const concatAction = `Событие ${target} ${action}`;
  const dtrumSendActionName = compact([stream, productPath, actionType, page, concatAction]).join(delimeter);

  return {
    actionName: dtrumSendActionName,
    actionProperties: {
      shortString: {
        universal_param1: product,
        ...(value && { universal_param2: value }),
      },
    },
  };
};

export const getDtrumViewLayout = (params: DtrumViewLayoutType, contextValue: ContextValueType) => {
  const { stream, productPath, delimeter, product } = contextValue;
  const { target, page, error } = params;
  const concatTarget = `Событие ${target}`;
  const dtrumViewActionName = [stream, productPath, ANALYTICS_ACTION_TYPES.VIEW_SCREEN, page, concatTarget].join(
    delimeter,
  );

  return {
    actionName: dtrumViewActionName,
    error,
    actionProperties: {
      shortString: {
        universal_param1: product,
      },
    },
  };
};
