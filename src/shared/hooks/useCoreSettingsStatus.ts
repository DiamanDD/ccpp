import { CORE_SETTINGS_CRED_CARD } from '../constants';
import { coreSettingsService } from '../lib';

export const useCoreSettingsStatus = (setting: string) => {
  return coreSettingsService.get(CORE_SETTINGS_CRED_CARD)?.[setting] === 'true';
};
