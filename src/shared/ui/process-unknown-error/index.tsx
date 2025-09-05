import React from 'react';

import { SubTitle, Title } from './styles';
import { Logo } from '../../assets';
import { useBreakpoints } from '../../hooks';
import { Button, Container, TechnicalError, theme } from '../../ui-kit';

interface Props {
  title?: string;
  description?: string;
  mainButtonText?: string;
  onClickMainButtonText: () => void;
  additionalButtonText?: string;
  onClickAdditionalButtonText: () => void;
}

const DEFAULT_ERROR_LOCALE = {
  title: 'Оформление кредитной карты временно недоступно',
  description: 'Мы уже работаем, чтобы это исправить. Попробуйте еще раз или повторите попытку позднее.',
  mainButtonText: 'Попробовать снова',
  additionalButtonText: 'На главную',
};

export const ProcessUnknownError: React.FC<Props> = ({
  onClickMainButtonText,
  mainButtonText,
  title,
  description,
  additionalButtonText,
  onClickAdditionalButtonText,
}: Props) => {
  const { isMobile } = useBreakpoints();

  return (
    <TechnicalError
      buttons={
        <>
          <Button css={{ width: '100%' }} onClick={onClickMainButtonText}>
            {mainButtonText ?? DEFAULT_ERROR_LOCALE.mainButtonText}
          </Button>
          <Button colorScheme="brand" css={{ width: '100%' }} onClick={onClickAdditionalButtonText} variant="tonned">
            {additionalButtonText ?? DEFAULT_ERROR_LOCALE.additionalButtonText}
          </Button>
        </>
      }
      css={
        isMobile
          ? {
              backgroundColor: theme.colors.background0_secondary,
              flexGrow: 1,
              justifyContent: 'space-between',
              paddingBottom: theme.space.x8.value,
            }
          : { padding: '32px 16px' }
      }
      hasBackground
      headline={
        <Title asTag="h1" autoFocus variant="headlineM">
          {title ?? DEFAULT_ERROR_LOCALE.title}
        </Title>
      }
      img={
        <Container css={{ paddingTop: '32px' }}>
          <Logo />
        </Container>
      }
      stickyButtons
      textFirst={
        <SubTitle variant="bodyM_paragraph_normal">{description ?? DEFAULT_ERROR_LOCALE.description}</SubTitle>
      }
    />
  );
};
