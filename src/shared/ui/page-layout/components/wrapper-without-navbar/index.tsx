import React, { type ReactNode } from 'react';

import { Block, Row, theme, Typography } from '../../../../ui-kit';

interface Props {
  children: ReactNode;
  secondChildren?: ReactNode;
  title?: string;
}

export const WrapperWithoutNavbar = ({ children, title, secondChildren }: Props) => {
  return (
    <Block
      css={{
        padding: theme.space.x8,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {secondChildren && secondChildren}
      {title && (
        <Row preset="noPadding">
          <Typography asTag="h2" variant="headlineM">
            {title}
          </Typography>
        </Row>
      )}
      {children}
    </Block>
  );
};
