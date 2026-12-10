# Week 13: Deployment

The Week 12 app, ready to put online: the API goes on Render, the Next.js app goes on Vercel. Three small changes make it safer to deploy, and `render.yaml` describes the Render service. The deploy steps are on the [Week 13 lesson page](https://docs.dorzairi.com/docs/b24d6b43-f434-4dd8-be24-121197d85d58/).

This is the finished version. In class, open [`../week13-deployment-codealong`](../week13-deployment-codealong) instead.

| Folder or file | What it is |
|---|---|
| `api/` | The Express API (port 4000) |
| `web/` | The Next.js app (port 3000) |
| `render.yaml` | Render Blueprint for the API |
| `diagrams/` | Drawings used on the lesson page |
| `screenshots/` | The Vercel import screens, step by step |

## Run it on your computer first

Deploy only what already works locally. Terminal 1, the API:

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

Log in at http://localhost:3000/login as `ava@example.com` / `campus-demo-ava`.

## Environment variables on each host

`.env` never leaves your computer, so each host needs its own copy of these values.

| Host | Variable | Value |
|---|---|---|
| Render (API) | `NODE_ENV` | `production` |
| Render (API) | `MONGODB_URI` | Your Atlas connection string |
| Render (API) | `SESSION_SECRET` | A new random value, not the one in your `.env` |
| Render (API) | `HOLIDAY_API_BASE_URL` | `https://date.nager.at/api/v3` |
| Vercel (web) | `API_ORIGIN` | Your Render URL, like `https://campus-events-api.onrender.com` (no `/` at the end) |

Render sets `PORT` itself. Don't add it.

## What changed since Week 12

| File | Change |
|---|---|
| `api/src/app.js` | Step 1: `/api/health` checks the database and answers 503 when it's disconnected |
| `api/src/server.js` | Step 2: `shutDown` closes the server and the database on `SIGTERM` (Render) and `SIGINT` (Ctrl+C) |
| `web/next.config.mjs` | Step 3: `next build` stops with a clear error when `API_ORIGIN` is missing |
| `render.yaml` | New. The Render service: free plan, `npm ci`, `npm start`, health check, env vars |
