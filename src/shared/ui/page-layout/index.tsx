import React, {type ReactNode} from 'react';

import {MobileWrapper, MobileWrapperWithoutNavbar, Wrapper, WrapperWithoutNavbar} from './components';
import {useBreakpoints} from '../../hooks';

type ScreenType = 'NTP' | 'NTB';

interface Props {
  title?: string;
  children: ReactNode;
  screenType: ScreenType;
  secondTitle?: string;
  secondChildren?: ReactNode;
  backLinkText?: string;
}

export const PageLayout = ({children, screenType, title, secondTitle, secondChildren, backLinkText}: Props) => {
  const {isMobile} = useBreakpoints();
  switch (screenType) {
    case 'NTP':
      return isMobile ? (
        <MobileWrapperWithoutNavbar secondChildren={secondChildren} title={title}>
          {children}
        </MobileWrapperWithoutNavbar>
      ) : (
        <WrapperWithoutNavbar secondChildren={secondChildren} title={title}>
          {children}
        </WrapperWithoutNavbar>
      );
    case 'NTB':
      return isMobile ? (
        <MobileWrapper secondChildren={secondChildren} secondTitle={secondTitle} title={title}>
          {children}
        </MobileWrapper>
      ) : (
        <Wrapper backLinkText={backLinkText} secondChildren={secondChildren} secondTitle={secondTitle} title={title}>
          {children}
        </Wrapper>
      );
    default:
      return null;
  }
};
