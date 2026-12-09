# Week 13 codealong: ready to deploy

Tonight the app goes online: the API on Render, the Next.js app on Vercel. Before that, three small changes make a deploy safer. Open this folder in class. Everything is built except 3 steps, cut into 7 small parts marked `TODO STEP` in the code.

Every part sits exactly where its lines go and ends with a **Check** you can try right away. Do them in order: the Todo Tree panel lists them STEP 1a, 1b, 2a... from top to bottom.

Stuck on a part? Open the same file in [`../week13-deployment`](../week13-deployment). That's the finished version.

## Start (two terminals)

Terminal 1, the API:

```bash
cd api
npm install
cp .env.example .env
# edit .env: paste your MONGODB_URI line from Week 9 over the one there (don't print it or share it),
# and put a long random value after SESSION_SECRET= (this command makes one):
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

Open http://localhost:3000/events and log in as `ava@example.com` / `campus-demo-ava`. Everything from Week 12 works.

## The steps

- [ ] **Step 1**, `api/src/app.js` (1a and 1b): `/api/health` checks the database and answers 503 when it's disconnected, so Render never switches to a broken deploy.
- [ ] **Step 2**, `api/src/server.js` (2a to 2d): `shutDown` closes the server and the database when Render sends `SIGTERM`, or when you press Ctrl+C.
- [ ] **Step 3**, `web/next.config.mjs` (3a): `next build` stops with a clear error when `API_ORIGIN` is missing.

## Pictures

![Where the app runs once deployed](../week13-deployment/diagrams/deploy-map.svg)

![Where the 3 steps go](../week13-deployment/diagrams/step-map.svg)

## Commands

Run these in Git Bash.

Step 1b, the health check:

```bash
curl -i http://localhost:4000/api/health
```

The 503 is for when the database drops after the API started, like Atlas restarting or the network failing. That's hard to cause in class. A wrong `MONGODB_URI` fails earlier: `connectDb` gives up after 10 seconds and exits, so the health check never answers and Render keeps the old deploy.

Step 2d, the shutdown: press Ctrl+C in Terminal 1. You see `Shutting down...` before the prompt comes back.

Step 3a, the build check, in the `web` folder:

```bash
API_ORIGIN= npm run build    # stops with "API_ORIGIN is not set"
npm run build                # passes, API_ORIGIN comes from .env
```

## Then deploy

The deploy steps (Atlas network access, Render with `render.yaml`, then Vercel with `API_ORIGIN`) are on the Week 13 lesson page. `render.yaml` in this folder is ready to use: in Render's Blueprint Path field, type `week13-deployment-codealong/render.yaml`.
