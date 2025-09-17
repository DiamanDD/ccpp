import React, { useEffect, type ReactNode, useCallback } from 'react';

import { styles } from './styles';
import { LITE } from '../../../../constants';
import { useNavBarState, history } from '../../../../lib';
import { Container, Row, Typography, Block, Section, theme } from '../../../../ui-kit';

interface Props {
  children: ReactNode;
  title?: string;
  secondTitle?: string;
  secondChildren?: ReactNode;
}

export const MobileWrapper = ({ children, secondChildren, title, secondTitle }: Props) => {
  const { setState, resetState } = useNavBarState();

  const onGoBackClick = useCallback(() => {
    history.push(LITE);
  }, []);

  useEffect(() => {
    setState({
      goBackAction: onGoBackClick,
    });

    return resetState;
  }, [setState, title, onGoBackClick, resetState]);

  return (
    <Container css={secondChildren ? styles : { ...styles, background: theme.colors.background1_primary }}>
      {secondChildren ? (
        <>
          <Block>
            <Row preset="noPaddingV">
              {title && (
                <Typography asTag="h1" variant="headlineL">
                  {title}
                </Typography>
              )}
            </Row>
            <Row preset="noPaddingV">{children}</Row>
          </Block>
          <Block style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            {secondTitle && (
              <Row preset="noPaddingTop">
                <Typography asTag="h2" variant="headlineM">
                  {secondTitle}
                </Typography>
              </Row>
            )}
            <Row css={{ flexGrow: 1 }} preset="noPaddingV">
              {secondChildren}
            </Row>
          </Block>
        </>
      ) : (
        <Container style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          <Section>
            <Row preset="noPaddingV">
              {title && (
                <Typography asTag="h1" variant="headlineL">
                  {title}
                </Typography>
              )}
            </Row>
          </Section>
          <Row style={{ flexGrow: 1 }}>{children}</Row>
        </Container>
      )}
    </Container>
  );
};
