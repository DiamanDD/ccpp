
import type React from 'react';
import { useContext } from 'react';

import { LocaleContext } from './context';

export function useLocaleContext<TLocale>() {

  return useContext<TLocale>(LocaleContext as React.Context<TLocale>);
}
