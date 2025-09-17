export const DEFAULT_STREAM = 'Стрим - Кредитные карты и овердрафты';

export const DEFAULT_DELIMITER = ' | ';

export const getDefaultProduct = (lite: boolean) =>
  lite
    ? `ВТБ лайт. Главный. Карты и счета. Кредитная карта. Карта возможностей`
    : 'ВТБ онлайн. Услуги. Блок Продукты и сервисы. Счета и карты. Кредитные. Карта возможностей';

export const MF_DISPLAY_DTRUM_ACTION = 'Загрузка и отображение';

export const ADDITIONAL_VIEW_PARAMS_ACTION = 'Доп. параметры для просмотра url';
