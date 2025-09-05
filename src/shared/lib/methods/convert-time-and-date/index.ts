import {format}  from 'date-fns';
import { ru } from 'date-fns/locale/ru'

export const convertDateV2 = (date?: string) => {
  /* 2023-10-22 -> 22.10.2023 */
  if (!date) return '';

  return format(new Date(date), 'P', { locale: ru });
};
