# Week 12 codealong: security settings

Tonight the API gets three security settings that Project M5 asks for: helmet's security headers, a limit on login tries, and a limit on how big a request can be. Open this folder in class. Everything is built except 3 steps in the API, cut into 7 small parts marked `TODO STEP` in the code. Step 4 has no code: it checks that no secret is in your git history.

Every part sits exactly where its lines go and ends with a **Check** you can try right away. Do them in order: the Todo Tree panel lists them STEP 1a, 1b, 1c... from top to bottom.

Stuck on a part? Open the same file in [`../week12-security`](../week12-security). That's the finished version.

## Start (two terminals)

Terminal 1, the API:

```bash
cd api
npm install
cp .env.example .env
# edit .env: paste your MONGODB_URI line from Week 9 or 11 over the one there,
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

Open http://localhost:3000/events and log in as `ava@example.com` / `campus-demo-ava`. Everything from Week 11 works. Tonight we only change the API.

## The steps

- [ ] **Step 1**, `api/src/app.js` and `api/public/index.html` (1a to 1c): helmet's security headers, and why the page's inline script has to move into a file.
- [ ] **Step 2**, `api/src/middleware/rate-limit.js`, `api/src/routes/auth.routes.js` and `api/src/routes/admin.routes.js` (2a to 2e): 5 failed login tries every 15 minutes, then 429, on both login forms.
- [ ] **Step 3**, `api/src/app.js` and `api/src/middleware/error-handler.js` (3a and 3b): bodies over 10kb get a 413.
- [ ] **Step 4**, no code: check that `.env` is ignored and that no secret is in your git history.

## Pictures

![Where the 3 steps go](../week12-security/diagrams/step-map.svg)

![What helmet changes](../week12-security/diagrams/helmet-headers.svg)

![The login limit](../week12-security/diagrams/login-limit.svg)

## curl commands

Run these in Git Bash, in the `api` folder.

Steps 1a and 1b, the headers (run it before and after):

```bash
curl -I http://localhost:4000/api/health
```

Step 2c, six wrong passwords in a row:

```bash
for i in 1 2 3 4 5 6; do
  curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:4000/api/auth/login -H "Content-Type: application/json" -d '{"email":"ava@example.com","password":"wrong"}'
done
```

Steps 3a and 3b, a 20kb body:

```bash
node -e "console.log(JSON.stringify({ title: 'x'.repeat(20000) }))" > big.json
curl -i -X POST http://localhost:4000/api/events -H "Content-Type: application/json" --data-binary @big.json
```

Step 4, secrets (in your project's folder, not this one):

```bash
git check-ignore -v api/.env
git log --all --oneline -- '*.env'
git log --all -p -S "mongodb+srv"
```

The first prints the `.gitignore` line that hides `.env` (no output means it is not ignored). The second should print nothing. The third shows every commit that added or removed a connection string: a fake one in `.env.example` is fine, your real password is not.

Delete `big.json` when you're done.
