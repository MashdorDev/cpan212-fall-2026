import { Router } from 'express';
import {
  createEventFromForm,
  deleteEventFromForm,
  listEventsPage,
  loginFromForm,
  loginPage,
  logoutFromForm,
  newEventPage,
} from '../controllers/admin.controller.js';
import { requireAdminLogin } from '../middleware/require-auth.js';
import { uploadImage } from '../middleware/upload-image.js';
// TODO STEP 2d: import the limiter here too
// Type under this comment:
//
//   import { loginLimiter } from '../middleware/rate-limit.js';
//

// Mounted at /admin in app.js. These routes send HTML pages, not JSON.
export const adminRouter = Router();

adminRouter.get('/login', loginPage);
// TODO STEP 2e: limit the admin login form
// It checks the same passwords as /api/auth/login, so without a limit it is a way around step 2c.
// Change the line below to:
//
//   adminRouter.post('/login', loginLimiter, loginFromForm);
//
// Check: open http://localhost:4000/admin/login and log in with a wrong password 6 times.
// The 6th try shows {"error":{"message":"Too many tries. Wait 15 minutes and try again."}}
adminRouter.post('/login', loginFromForm);
adminRouter.post('/logout', logoutFromForm);

// Every admin route below this line needs a logged-in user. Routes above it don't.
adminRouter.use(requireAdminLogin);

adminRouter.get('/events', listEventsPage);
adminRouter.get('/events/new', newEventPage);
adminRouter.post('/events', uploadImage, createEventFromForm);
// Deleting changes data, so it is a POST from a form. A GET link could be triggered by a crawler or a prefetch.
adminRouter.post('/events/:id/delete', deleteEventFromForm);
