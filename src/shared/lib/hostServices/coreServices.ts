import { create } from 'mf_1488_core/ServiceLocator';

import packageJson from '../../../../package.json';

const { name, version } = packageJson;

const coreServices = create({ meta: { app: { name, version } } });

export const analytics = coreServices.getService('Analytics');
export const coreSettingsService = coreServices.getService('CoreSettings');
export const history = coreServices.getService('History');
export const http = coreServices.getService('HttpClient');
export const layoutService = coreServices.getService('LayoutService');
export const MFLoader = coreServices.getService('MFLoader');
