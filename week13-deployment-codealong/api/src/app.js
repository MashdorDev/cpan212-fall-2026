import path from 'node:path';
import express from 'express';
// TODO STEP 1a: import mongoose
// The health check in Step 1b asks mongoose if the database is connected. Type under this comment:
//
//   import mongoose from 'mongoose';
//
// Check: npm run dev restarts with no error in Terminal 1.
import helmet from 'helmet';
import { sessionMiddleware } from './session.js';
import { authRouter } from './routes/auth.routes.js';
import { eventsRouter } from './routes/events.routes.js';
import { adminRouter } from './routes/admin.routes.js';
import { requestLogger } from './middleware/request-logger.js';
import { notFound } from './middleware/not-found.js';
import { errorHandler } from './middleware/error-handler.js';
import { formatEventDate } from './utils/dates.js';
import { UPLOADS_DIR } from './utils/uploads.js';

export const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(import.meta.dirname, 'views'));
// Everything in app.locals is available inside every template.
app.locals.formatEventDate = formatEventDate;
// A proxy in front of this API tells it the caller's address in an X-Forwarded-For header.
// On your computer that proxy is the web app's /api rewrite. On Render it's Render's load balancer.
// Trusting 1 proxy makes req.ip the address that proxy saw, so the login limit counts each caller
// on their own. Once deployed, a request from the Vercel app passes two proxies (Vercel, then Render),
// so req.ip is the Vercel server's address. Trusting 2 would let anyone calling Render directly fake it.
app.set('trust proxy', 1);

// Order matters: Express runs middleware and routes top to bottom.
// helmet goes first, so every response gets its security headers, even an error.
// It adds headers that make the browser stricter, and removes X-Powered-By: Express.
app.use(helmet());
app.use(requestLogger);
// Body parsers come before the routes, or req.body is undefined.
// 10kb is plenty for an event or a login. A bigger body gets a 413 before any route runs.
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(express.static(path.join(import.meta.dirname, '..', 'public')));
app.use('/uploads', express.static(UPLOADS_DIR));
// After the static files, so loading a CSS file or an image doesn't look up a session.
// Before the routes, so they can read and write req.session.
app.use(sessionMiddleware);

// Render only switches traffic to a new deploy when this answers 2xx, so a deploy with a broken
// MONGODB_URI never replaces a working one. It's also the URL to open to wake a sleeping free instance.
app.get('/api/health', (req, res) => {
  // TODO STEP 1b: check the database in /api/health
  // readyState 1 means connected. Replace the line below with:
  //
  //   if (mongoose.connection.readyState !== 1) {
  //     res.status(503).json({ status: 'error', database: 'disconnected' });
  //     return;
  //   }
  //   res.json({ status: 'ok', database: 'connected' });
  //
  // Check: in Git Bash, curl -i http://localhost:4000/api/health
  // 200 OK and {"status":"ok","database":"connected"}.
  res.json({ status: 'ok' });
});
app.use('/api/auth', authRouter);
app.use('/api/events', eventsRouter);
app.use('/admin', adminRouter);

// These two stay last: notFound catches anything no route matched,
// errorHandler catches anything thrown along the way.
app.use(notFound);
app.use(errorHandler);
