import { useContext } from 'react';

import { AnalyticsContext } from '../provider';

export const useAnalyticsProviderValue = () => {
  const { stream = '', productPath = '', product = '', delimeter = '', referrer } = useContext(AnalyticsContext);
  if (!stream || !productPath) {
    console.error('Необходимо объявить ненулевые значения переменных stream и productPath');
  }

  return { stream, productPath, delimeter, product, referrer };
};
