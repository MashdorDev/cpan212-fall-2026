# Week 12: Security

The Week 11 app with three security settings in the API: helmet's security headers, a rate limit on register and login, and a 10kb limit on request bodies. The web app is the same as Week 11. These are the security parts of Project M5.

This is the finished version. In class, open [`../week12-security-codealong`](../week12-security-codealong) instead.

| Folder | What it is |
|---|---|
| `api/` | The Express API (port 4000), now with `helmet()`, `loginLimiter` and body limits |
| `web/` | The Next.js app (port 3000), unchanged since Week 11 |

## Run both (two terminals)

Terminal 1, the API:

```bash
cd api
npm install
cp .env.example .env
# edit .env: paste your Week 9 MONGODB_URI, and put a long random value after SESSION_SECRET= (this command makes one):
node -e "console.log(crypto.randomBytes(32).toString('base64'))"
npm run seed
npm run dev
```

Terminal 2, the Next.js app:

```bash
cd web
npm install
cp .env.example .env
npm run dev
```

## Demo accounts

| Name | Email | Password |
|---|---|---|
| Ava Martin | `ava@example.com` | `campus-demo-ava` |
| Sam Lee | `sam@example.com` | `campus-demo-sam` |

The passwords are fake and only exist in your own database.

## What changed since Week 11

| File | Change |
|---|---|
| `api/src/app.js` | `app.use(helmet())` before everything else, and `limit: '10kb'` on `express.json()` and `express.urlencoded()` |
| `api/public/index.html`, `api/public/js/events-page.js` | The page's inline script moved into a file, because helmet's Content Security Policy blocks inline scripts |
| `api/src/middleware/rate-limit.js` | New. `loginLimiter`: 5 failed tries per IP address every 15 minutes, then 429 |
| `api/src/routes/auth.routes.js` | `loginLimiter` on register and login |
| `api/src/routes/admin.routes.js` | `loginLimiter` on the admin login form too |
| `api/src/app.js` | `trust proxy`, so each browser behind the web app gets its own count |
| `api/src/middleware/error-handler.js` | 413 with a clear message for a body over 10kb |
| `api/package.json` | `helmet` and `express-rate-limit` |

The curl commands to try each one are in [`api/README.md`](api/README.md).

## Keep secrets out of git

Nothing in the code does this for you. Before you push:

```bash
git check-ignore -v api/.env              # prints the .gitignore line that hides it. No output means it is NOT ignored.
git log --all --oneline -- '*.env'        # no output means no .env was ever committed
git log --all -p -S "mongodb+srv"         # every commit that added or removed a connection string
```

The last one may show the fake value in `.env.example`. That's fine. A string with your real username and password is not.

If a real password ever reached GitHub, deleting the file is not enough: it's still in the history. Change the password in Atlas, put the new one only in `.env`, and say so in your README.
