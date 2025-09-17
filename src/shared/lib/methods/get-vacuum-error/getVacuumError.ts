import { type AxiosError } from 'axios';

import { type VacuumErrorType } from '@/types';

export const getVacuumError = (error: AxiosError, code: string) => {
  const vacuumError: VacuumErrorType = error.response?.data as VacuumErrorType;
  const data = vacuumError.errors.find((err) => err.code === code);
  if (data && data.code === code) {
    return data.type;
  }
  return undefined;
};
