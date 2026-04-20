import { rateLimit } from 'express-rate-limit';
import limiterConfig from '../../../configs/limiter-config.js';
import { LimiterMessages } from '../enums/limiter-messages.js';

const MAX_ATTEMPTS = 5;

export const authLimiter = rateLimit({
  windowMs: limiterConfig.fiveMinutesMs,
  limit: MAX_ATTEMPTS,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    message: LimiterMessages.AUTH_LIMIT,
  },
});