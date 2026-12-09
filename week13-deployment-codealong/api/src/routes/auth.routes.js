import { Router } from 'express';
import { login, logout, me, register } from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/require-auth.js';
import { loginLimiter } from '../middleware/rate-limit.js';

// Mounted at /api/auth in app.js.
export const authRouter = Router();

// loginLimiter runs first. It counts the try, and answers 429 once there have been too many.
authRouter.post('/register', loginLimiter, register);
authRouter.post('/login', loginLimiter, login);
authRouter.post('/logout', logout);
// requireAuth runs first. It answers 401, or puts the user in req.user and calls me().
authRouter.get('/me', requireAuth, me);
