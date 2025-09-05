import { ClientType } from '@/types';

import { getDomain } from './getDomain';
import { JWT_NTB, JWT_NTP } from './testData';

describe('getDomain', () => {
  it('должна возвращать ClientType.NTP для домена "master"', () => {
    expect(getDomain(JWT_NTP)).toBe(ClientType.NTP);
  });

  it('должна возвращать ClientType.NTB для других доменов', () => {
    expect(getDomain(JWT_NTB)).toBe(ClientType.NTB);
  });
});
