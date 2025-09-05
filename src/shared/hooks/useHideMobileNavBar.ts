import { useEffect } from 'react';

import { useBreakpoints } from "./useBreakpoints";
import { useNavBarState, } from '../lib/hostServices';

export const useHideMobileNavBar = () => {
  const { isSinceTablet } = useBreakpoints();
  const { hideForCurrentRoute, showForCurrentRoute, setState, resetState } = useNavBarState();

  useEffect(() => {
    if (isSinceTablet) {
      hideForCurrentRoute();
      setState({ replaceWithHeader: false });
    }

    return () => {
      if (isSinceTablet) {
        showForCurrentRoute();
        resetState('replaceWithHeader');
      }
    };
  }, [isSinceTablet, hideForCurrentRoute, showForCurrentRoute, resetState, setState]);
};
