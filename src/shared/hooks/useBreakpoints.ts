import { useMedia, config } from '@omega/ui-retail';

export const useBreakpoints = () => {
  const isDesktop = useMedia(config.media.md);
  const isTablet = useMedia(config.media.sm) && !isDesktop;
  const isMobile = !isDesktop && !isTablet;
  const isSinceTablet = !isDesktop;

  return { isDesktop, isSinceTablet, isTablet, isMobile };
};
