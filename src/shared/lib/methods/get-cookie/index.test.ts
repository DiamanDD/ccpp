import { getCookie } from './getCookie';

const originalDocumentCookie = document.cookie;

beforeEach(() => {
  document.cookie = '';
});

afterEach(() => {
  document.cookie = originalDocumentCookie;
});

test('Получение значения cookie', () => {
  document.cookie = 'myCookie=123';
  expect(getCookie('myCookie')).toBe('123');
});

test('Получение значения несуществующей cookie', () => {
  expect(getCookie('nonExistentCookie')).toBe('');
});
