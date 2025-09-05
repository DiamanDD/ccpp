import { useMemo } from 'react';

export type TokensWso = {
  scope: string;
  accessToken: string;
  refreshToken: string;
  idToken: string;
  sessionDataKey?: string;
  accessTokenEpa?: string;
  refreshTokenEpa?: string;
};
const tokenKey = '@vtb/auth';

export const getTokensData = (): TokensWso | null => JSON.parse(sessionStorage.getItem(tokenKey) || 'null');

export const useJWT = (): string | null => {
  return useMemo(() => {
    const tokensData = getTokensData();

    return tokensData ? tokensData.idToken : null;
  }, []);
};
