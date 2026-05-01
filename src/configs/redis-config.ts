import dotenv from 'dotenv';

dotenv.config();

type RedisConfig = {
  host: string,
  port: number,
};

const redisConfig: RedisConfig = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: parseInt(process.env.REDIS_PORT || '6379'),
};

export default redisConfig;