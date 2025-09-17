import React, {type FC, type ReactNode} from 'react';
import {Provider} from 'react-redux';

import {rootStore} from '../store'

interface StoreProviderProps {
  children?: ReactNode;
}

export const StoreProvider: FC<StoreProviderProps> = ({children}) => {
  return <Provider store={rootStore}>{children}</Provider>;
};
