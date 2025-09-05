import { type CSS, theme } from '@omega/ui-retail';

export const customScrollStyle: CSS = {
  '&::-webkit-scrollbar': {
    width: '6px',
  },
  '&::-webkit-scrollbar-track': {
    background: theme.colors.background0_primary,
  },

  ' &::-webkit-scrollbar-thumb': {
    background: theme.colors.userChoice_off_bodyNormal,
    borderRadius: '5px',
  },
};
