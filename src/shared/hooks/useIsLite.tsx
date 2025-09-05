import { useLocation } from 'react-router-dom';

import { LITE } from '../constants';

export const useIsLite = () => {
  const { pathname } = useLocation();

  return pathname.startsWith(LITE);
};
