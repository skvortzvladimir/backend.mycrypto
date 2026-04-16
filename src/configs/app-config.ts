import dotenv from 'dotenv';

dotenv.config();

type AppConfig = {
  host: string,
  port: number,
  apiPrefix: string,
};

const appConfig: AppConfig = {
  host: process.env.APP_HOST || '127.0.0.1',
  port: parseInt(process.env.APP_PORT || '80'),
  apiPrefix: process.env.API_PREFIX || '',
};

export default appConfig;