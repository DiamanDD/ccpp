import React, { type ReactNode, useEffect } from 'react';

import { useNavBarState } from '../../../../lib/hostServices';
import { Block, Row, theme, Typography } from '../../../../ui-kit';

interface Props {
  children: ReactNode;
  secondChildren?: ReactNode;
  title?: string;
}

export const MobileWrapperWithoutNavbar = ({ children, title, secondChildren }: Props) => {
  const { hideForCurrentRoute, showForCurrentRoute } = useNavBarState();

  useEffect(() => {
    hideForCurrentRoute();

    return () => {
      showForCurrentRoute();
    };
    // eslint-disable-next-line
  }, []);

  return (
    <Block
      css={{
        gridTemplateRows: 'min-content',
        boxSizing: 'border-box',
        padding: theme.space.x5,
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
      }}
    >
      <Row preset="noPadding">{secondChildren && secondChildren}</Row>
      {title && (
        <Row preset="noPadding">
          <Typography asTag="h2" variant="headlineM">
            {title}
          </Typography>
        </Row>
      )}
      <Row css={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }} preset="noPadding">
        {children}
      </Row>
    </Block>
  );
};
