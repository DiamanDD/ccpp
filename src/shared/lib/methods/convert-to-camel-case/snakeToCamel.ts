import camelCase from 'lodash.camelcase';
import mapKeys from 'lodash.mapkeys';
import pickBy from 'lodash.pickby';

import { type CamelizeKeys } from '@/types';

export const snakeToCamel = <T extends Record<string, any>>(data: T): CamelizeKeys<T> => {
  const filteredData = pickBy(
    data,
    (value, key) =>
      (key.startsWith('utm_') && key !== 'utm_login' && value !== 'null' && value !== 'undefined') ||
      key === 'deeplink',
  );

  return mapKeys(filteredData, (_, key) => camelCase(key)) as CamelizeKeys<T>;
};
