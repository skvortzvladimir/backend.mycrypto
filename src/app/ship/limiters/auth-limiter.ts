import { rateLimit } from 'express-rate-limit';
import limiterConfig from '../../../configs/limiter-config.js';
import { LimiterMessages } from '../enums/limiter-messages.js';

export const authLimiter = rateLimit({
  windowMs: limiterConfig.fiveMinutesMs,
  limit: limiterConfig.maxAttempts,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    message: LimiterMessages.AUTH_LIMIT,
  },
});