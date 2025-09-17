export const CREDIT_CARD_ISSUE_PAGES = {
  CITY_PAGE: 'Экран выбор города',
  WAITING_FINAL_PAGE: 'Экран ожидания стабильного статуса',
  END_PAGE: 'Экран Успешного оформления кредитной карты',
  STOP_LIST_PAGE: 'Экран Стоп Лист',
  REDIRECT_REACT_PAGE: 'Экран  редирект оффер',
  REDIRECT_REACT_NO_OFFER_PAGE: 'Экран  редирект нет оффера',
  REDIRECT_AC_PAGE: 'Экран  редирект на анкетный сервис',
  GET_OFFER_PAGE: 'Экран получения офера',
  FINAL_PAGE: 'Экран технической ошибки',
  PIXEL_PAGE: 'Экран Отправки пикселей',
} as const;

export type PagesType = (typeof CREDIT_CARD_ISSUE_PAGES)[keyof typeof CREDIT_CARD_ISSUE_PAGES];
