import { doesItExpire } from './index';

describe('capitalizeFirstLetter', () => {
  it('capitalizeFirstLetter', () => {
    expect(doesItExpire('2023-09-15')).toEqual(true);
    const noExpiredDay = new Date(new Date().setDate(new Date().getDate() + 20)).toISOString();
    expect(doesItExpire(noExpiredDay)).toEqual(false);
  });
});
