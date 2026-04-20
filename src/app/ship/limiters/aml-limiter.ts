import { rateLimit } from 'express-rate-limit';
import limiterConfig from '../../../configs/limiter-config.js';
import { LimiterMessages } from '../enums/limiter-messages.js';

const MAX_ATTEMPTS = 1;

export const amlLimiter = rateLimit({
  windowMs: limiterConfig.oneDayMs,
  limit: MAX_ATTEMPTS,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    message: LimiterMessages.AML_LIMIT,
  },
});