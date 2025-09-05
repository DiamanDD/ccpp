import { useLocation } from 'react-router-dom';

import { LITE, MAIN } from '../constants';

export const useMainLocation = () => {
  const { pathname } = useLocation();

  return pathname.startsWith(LITE) ? LITE : MAIN;
};
