import {DataSource} from 'typeorm';
import appConfig from '../../../configs/app-config.js';
import databaseConfig from '../../../configs/database-config.js';

const mariadb: DataSource = new DataSource({
  type: databaseConfig.type,
  host: databaseConfig.host,
  port: databaseConfig.port,
  username: databaseConfig.username,
  password: databaseConfig.password,
  database: databaseConfig.database,
  charset: databaseConfig.charset,
  timezone: '+00:00',
  entities: [
    `${appConfig.jsRoot}/app/containers/**/**/models/*.js`,
  ],
  migrations: [
    `${appConfig.jsRoot}/app/containers/**/**/data/migrations/*.js`
  ],
});

export default mariadb;