import { Block } from '@omega/ui-retail';
import React, { type ReactNode } from 'react';

import { styles } from './styles';
import { Container, Row, Typography } from '../../../../ui-kit';
import { BackLink } from '../../backLink';

interface Props {
  children: ReactNode;
  title?: string;
  secondTitle?: string;
  secondChildren?: ReactNode;
  backLinkText?: string;
}

export const Wrapper = ({ children, secondChildren, title, secondTitle, backLinkText }: Props) => {
  return (
    <Container css={styles}>
      <Block>
        <Row preset="noPaddingTop">
          <BackLink title={backLinkText} />
        </Row>
        <Row preset="noPaddingV">
          {title && (
            <Typography asTag="h2" autoFocus variant="headlineL">
              {title}
            </Typography>
          )}
        </Row>
        <Row preset="noPaddingV">{children}</Row>
      </Block>
      {secondChildren && (
        <Block>
          {secondTitle && (
            <Row preset="noPaddingTop">
              <Typography asTag="h3" variant="headlineM">
                {secondTitle}
              </Typography>
            </Row>
          )}
          <Row preset="noPaddingV">{secondChildren}</Row>
        </Block>
      )}
    </Container>
  );
};
