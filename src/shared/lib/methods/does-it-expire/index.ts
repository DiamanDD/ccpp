import { differenceInBusinessDays } from 'date-fns';

import { DAYS_BEFORE_OFFER_EXPIRES } from '../../../constants';

export const doesItExpire = (date: string) => {
  const difference = differenceInBusinessDays(new Date(date), new Date());

  return difference < DAYS_BEFORE_OFFER_EXPIRES;
};
