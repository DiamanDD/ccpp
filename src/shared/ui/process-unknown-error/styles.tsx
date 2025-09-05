import { styled, theme, Typography } from '@omega/ui-retail';

export const Title = styled(Typography, {
  padding: `${theme.sizes.x10} ${theme.sizes.x2} ${theme.sizes.x2}`,
  textAlign: 'center',

  '@md': {
    padding: `${theme.sizes.x10} ${theme.sizes.x6} ${theme.sizes.x2}`,
  },
});

export const SubTitle = styled(Typography, {
  color: theme.colors.text_secondary,
  textAlign: 'center',
  padding: `0 ${theme.sizes.x2} ${theme.sizes.x6}`,

  '@md': {
    padding: `0 ${theme.sizes.x6} ${theme.sizes.x6}`,
  },
});
