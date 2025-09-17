import React from 'react';

import { Block, Container, Row, Skeleton, theme } from '@/shared/ui-kit';
import { PageLayout } from '@/shared/ui';
interface Props {
  title:string
  subtitle:string
  backLinkText:string
}
export const NtbSkeleton = ({title,subtitle,backLinkText}:Props) => {


  return (
    <PageLayout
      backLinkText={backLinkText}
      screenType="NTB"
      secondChildren={
        <Block hPadding="0" vPadding="0">
          <Row preset="noPadding">
            <Container
              css={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <Skeleton width="50%" withBorder={false} />

              <Skeleton borderRadius={theme.radii.x3.value} height={52} width="100%" withBorder={false} />
            </Container>
          </Row>
          <Row preset="onlyPaddingTop">
            <Skeleton borderRadius={theme.radii.x3.value} height={52} width="100%" withBorder={false} />
          </Row>
        </Block>
      }
      secondTitle={subtitle}
      title={title}
    >
      <Block hPadding="0" vPadding="0">
        <Row preset="onlyPaddingTop">
          <Skeleton.Cell width="100%" withBorder={false} withPadding={false} />
        </Row>
        <Row preset="noPadding">
          <Skeleton.Cell width="100%" withBorder={false} withPadding={false} />
        </Row>
      </Block>
    </PageLayout>
  );
};
