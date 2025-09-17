import React from 'react';

import { Skeleton, theme, Typography, Block, Container, Row } from '@/shared/ui-kit/';

interface Props {
  title: string;
}

export const NtpSkeleton = ({ title }: Props) => {
  return (
    <Block>
      <Row preset="noPaddingTop">
        <Skeleton borderRadius={theme.radii.x4.value} height={184} width="100%" withBorder={false} />
      </Row>
      <Row>
        <Typography autoFocus variant="headlineM">
          {title}
        </Typography>
      </Row>
      <Row preset="noPaddingTop">
        <Container
          css={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <Skeleton borderRadius={theme.radii.x2.value} height={20} width="70%" />
          <Skeleton borderRadius={theme.radii.x4.value} height={16} width="65%" />
        </Container>
      </Row>
      <Row preset="noPaddingTop">
        <Container
          css={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <Skeleton borderRadius={theme.radii.x2.value} height={20} width="70%" />
          <Skeleton borderRadius={theme.radii.x4.value} height={16} width="65%" />
        </Container>
      </Row>
      <Row preset="noPaddingV">
        <Skeleton borderRadius={theme.radii.x2.value} height={52} width="100%" withBorder={false} />
      </Row>
      <Row preset="noPaddingV">
        <Skeleton borderRadius={theme.radii.x2.value} height={52} width="100%" withBorder={false} />
      </Row>
    </Block>
  );
};
