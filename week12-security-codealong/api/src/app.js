import path from 'node:path';
import express from 'express';
// TODO STEP 1a: import helmet
// helmet is already in package.json, so npm install got it. Type under this comment:
//
//   import helmet from 'helmet';
//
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
// The web app on port 3000 forwards every /api request to this API, and tells it the browser's
// address in an X-Forwarded-For header. Trusting 1 proxy makes req.ip that browser's address,
// so the login limit counts each person on their own instead of everyone together.
app.set('trust proxy', 1);

// Order matters: Express runs middleware and routes top to bottom.
// TODO STEP 1b: turn helmet on
// Before this part, run curl -I http://localhost:4000/api/health and look for X-Powered-By: Express.
// helmet goes first, so every response gets its security headers, even an error.
// It adds headers that make the browser stricter, and removes X-Powered-By: Express.
// Type under this comment:
//
//   app.use(helmet());
//
// Check: in Git Bash, curl -I http://localhost:4000/api/health
// X-Powered-By: Express is gone, and Content-Security-Policy, X-Content-Type-Options
// and Strict-Transport-Security are new.
// Then open http://localhost:4000/ It's stuck on "Loading events...". Press F12, Console:
// the browser says the Content Security Policy blocked an inline script. Step 1c fixes that.
app.use(requestLogger);
// Body parsers come before the routes, or req.body is undefined.
// TODO STEP 3a: limit the size of a request body
// 10kb is plenty for an event or a login. A bigger body gets a 413 before any route runs.
// Change the two lines below to:
//
//   app.use(express.json({ limit: '10kb' }));
//   app.use(express.urlencoded({ extended: false, limit: '10kb' }));
//
// Check: send the 20kb body from the lesson page. Before this part it got a 401 (you're not
// logged in). Now it gets 413 "request entity too large" before the route runs.
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(import.meta.dirname, '..', 'public')));
app.use('/uploads', express.static(UPLOADS_DIR));
// After the static files, so loading a CSS file or an image doesn't look up a session.
// Before the routes, so they can read and write req.session.
app.use(sessionMiddleware);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});
app.use('/api/auth', authRouter);
app.use('/api/events', eventsRouter);
app.use('/admin', adminRouter);

// These two stay last: notFound catches anything no route matched,
// errorHandler catches anything thrown along the way.
app.use(notFound);
app.use(errorHandler);
