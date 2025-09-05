import jwt_decode from 'jwt-decode';

import { ClientType } from '@/types';

export const getDomain = (jwt: string) => {
  const decoded = jwt_decode(jwt);
  // @ts-ignore
  switch (decoded.domain) {
    case 'master':
      return ClientType.NTP;
    default:
      return ClientType.NTB;
  }
};
