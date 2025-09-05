import { useEffect } from 'react';

import { LAYOUT_PARTS, layoutService } from '../lib';
export const useTabBarVisibilityToggle = (isVisible = true) => {
  useEffect(() => {
    if (!isVisible) {
      layoutService.hide([LAYOUT_PARTS.TABBAR, LAYOUT_PARTS.FOOTER], 'mf_1383_1_ccpp_vacuum_ui');
    }

    return () => {
      layoutService.show([LAYOUT_PARTS.TABBAR, LAYOUT_PARTS.FOOTER], 'mf_1383_1_ccpp_vacuum_ui');
    };
  }, [isVisible]);
};
