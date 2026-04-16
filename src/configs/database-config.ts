import dotenv from 'dotenv';

dotenv.config();

type DatabaseConfig = {
  type: 'mariadb',//'postgres' | 'mysql' |
  host: string,
  port: number,
  username: string,
  password: string,
  database: string,
  charset: string,
};

const databaseConfig: DatabaseConfig = {
  type: process.env.DB_CONNECTION as 'mariadb'//'postgres' | 'mysql' |
  || 'mariadb',
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USERNAME || 'db_username',
  password: process.env.DB_PASSWORD || 'db_password',
  database: process.env.DB_DATABASE || 'db_database',
  charset: 'utf8mb4_unicode_ci',
};

export default databaseConfig;