import qs from 'qs';
import { useLocation } from 'react-router-dom';

import { type QueryParamsType } from '@/types';

import { snakeToCamel } from '../lib';

export const useQueryParams = () => {
  const useQueryParamsObject = <T extends { [k: string]: any }>(): T => {
    const { search } = useLocation();

    return qs.parse(search, { ignoreQueryPrefix: true }) as T;
  };

  return snakeToCamel<QueryParamsType>(useQueryParamsObject<QueryParamsType>());
};
