import { Router } from 'express';
import { login, logout, me, register } from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/require-auth.js';
// TODO STEP 2b: import the limiter
// Type under this comment:
//
//   import { loginLimiter } from '../middleware/rate-limit.js';
//

// Mounted at /api/auth in app.js.
export const authRouter = Router();

// TODO STEP 2c: put the limiter on register and login
// loginLimiter runs first. It counts the try, and answers 429 once there have been too many.
// Change the two lines below to:
//
//   authRouter.post('/register', loginLimiter, register);
//   authRouter.post('/login', loginLimiter, login);
//
// Check: run the 6-login loop from the lesson page. Tries 1 to 5 answer 401, the 6th answers 429.
// Then try to log in at http://localhost:3000/login The form shows "Too many tries...".
// Save any file in api/src to restart the API and start the count over.
authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
// requireAuth runs first. It answers 401, or puts the user in req.user and calls me().
authRouter.get('/me', requireAuth, me);
