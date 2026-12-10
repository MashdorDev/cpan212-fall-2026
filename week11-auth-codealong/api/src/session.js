import MongoStore from 'connect-mongo';
import session from 'express-session';

// The cookie's name. The web app's proxy.js looks for a cookie with this name, so keep the two the same.
export const SESSION_COOKIE_NAME = 'campus.sid';

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

// Both values are needed before the API can start, so check them now.
const secret = process.env.SESSION_SECRET;
if (!secret) {
  console.error('SESSION_SECRET is not set. Copy it from .env.example into .env and put a long random value after the =.');
  process.exit(1);
}
const mongoUrl = process.env.MONGODB_URI;
if (!mongoUrl) {
  console.error('MONGODB_URI is not set. Copy .env.example to .env and put your connection string in it.');
  process.exit(1);
}
  const store = MongoStore.create({mongoUrl: mongoUrl, collectionName:'sessions'});
  const cookieSettings = { 
    httpOnly: true,
    sameSite:'lax',
    secure: process.env.NODE_ENV ==='production',
    maxAge: SEVEN_DAYS,
  };

  export const sessionMiddleware = session({
    name: SESSION_COOKIE_NAME,
    secret: secret,
    store: store,
    resave: false,
    saveUninitialized: false,
    cookie: cookieSettings,
  })
