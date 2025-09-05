import { snakeToCamel } from './snakeToCamel';

describe('snakeToCamel', () => {
  it('should convert snake_case keys to camelCase', () => {
    const snakeCaseData = { utm_product_id: 1, utm_partner_id: 2 };

    expect(snakeToCamel(snakeCaseData)).toEqual({
      utmProductId: 1,
      utmPartnerId: 2,
    });
  });

  it('should handle an empty object', () => {
    const emptyObject = {};

    expect(snakeToCamel(emptyObject)).toEqual({});
  });
  it('should convert snake_case keys to camelCase excluding the null and undefined value', () => {
    const snakeCaseData = {
      utm_product_id: 1,
      utm_partner_id: 2,
      utm_source: 'null',
      utm_source2: 'undefined',
    };

    expect(snakeToCamel(snakeCaseData)).toEqual({
      utmProductId: 1,
      utmPartnerId: 2,
    });
  });
  it('should convert snake_case keys to camelCase excluding the null and utm_login key', () => {
    const snakeCaseData = {
      utm_product_id: 1,
      utm_partner_id: 2,
      utm_login: 3,
    };

    expect(snakeToCamel(snakeCaseData)).toEqual({
      utmProductId: 1,
      utmPartnerId: 2,
    });
  });
  it('should convert snake_case keys to camelCase excluding  code key', () => {
    const snakeCaseData = { utm_product_id: 1, utm_partner_id: 2, code: 3 };

    expect(snakeToCamel(snakeCaseData)).toEqual({
      utmProductId: 1,
      utmPartnerId: 2,
    });
  });
});
