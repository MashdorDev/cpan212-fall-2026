import { rateLimit } from 'express-rate-limit';

const FIFTEEN_MINUTES = 15 * 60 * 1000;

// TODO STEP 2a: the login limiter
// For register and login. Each IP address gets 5 failed tries every 15 minutes, counted together for both routes.
// That is plenty for a person who mistyped a password, and far too few to guess one.
// The 6th failed try gets a 429 with this message, in the same shape as our other errors.
// The count is kept in the API's memory, so restarting the API starts it over.
// Type under this comment:
//
//   export const loginLimiter = rateLimit({
//     windowMs: FIFTEEN_MINUTES,
//     limit: 5,
//     message: { error: { message: 'Too many tries. Wait 15 minutes and try again.' } },
//     skipSuccessfulRequests: true,
//     standardHeaders: 'draft-8',
//     legacyHeaders: false,
//   });
//
// skipSuccessfulRequests: a login or register that works doesn't count as a try.
// standardHeaders sends a RateLimit header that says how many tries are left.
// Nothing uses loginLimiter yet. Step 2b puts it on the routes.
