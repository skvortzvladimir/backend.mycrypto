import dotenv from 'dotenv';
import { TimezoneType } from '../app/ship/enums/timezone-type.js';
import path from 'path';

dotenv.config();

type AppConfig = {
  root: string,
  jsRoot: string,
  name: string,
  publicStoragePath: string,
  logStoragePath: string,
  host: string,
  port: number,
  apiPrefix: string,
  env: string,
  timezone: string,
  frontUrl: string,
  superAdminEmail: string,
  superAdminPassword: string,
  sessionSecret: string,
};

const appConfig: AppConfig = {
  root: path.join(import.meta.dirname, '../..'),  // корень проекта вида /.../backend.mycrypto
  jsRoot: path.join(import.meta.dirname, '..'),  // корень проекта вида /.../backend.mycrypto/dist
  name: process.env.APP_NAME || 'app',
  publicStoragePath: process.env.PUBLIC_STORAGE_PATH as string,
  logStoragePath: process.env.LOG_STORAGE_PATH as string,
  host: process.env.APP_HOST || '127.0.0.1',
  port: parseInt(process.env.APP_PORT || '80'),
  apiPrefix: process.env.API_PREFIX || '',
  env: process.env.APP_ENV || 'production',
  timezone: TimezoneType.MOSCOW,
  frontUrl: process.env.APP_FRONT_URL || '127.0.0.1',
  superAdminEmail: process.env.SUPER_ADMIN_EMAIL as string,
  superAdminPassword: process.env.SUPER_ADMIN_PASSWORD as string,
  sessionSecret: process.env.SESSION_SECRET as string,
};

export default appConfig;