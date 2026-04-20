import dotenv from 'dotenv';

dotenv.config();

type LimiterConfig = {
  oneSecondMs: number,
  oneMinuteMs: number,
  fiveMinutesMs: number,
  maxAttempts: number,
};

const limiterConfig: LimiterConfig = {
  oneSecondMs: 1000,
  oneMinuteMs: 60 * 1000,
  fiveMinutesMs: 5 * 60 * 1000,
  maxAttempts: 5,
};

export default limiterConfig;