import { type MutableRefObject, useEffect, useRef } from 'react';

export const useAutofocus = <GItem extends HTMLElement>(): MutableRefObject<GItem | null> => {
  const autofocusRef = useRef<GItem>(null);

  useEffect(() => {
    autofocusRef.current?.focus();
  }, [autofocusRef]);

  return autofocusRef;
};
