# Week 13: Campus Events API, ready to deploy

The Week 12 API (helmet, a rate limit on register and login, a 10kb limit on request bodies), plus a health check that tests the database and a clean shutdown for Render. The week README (`../README.md`) has the demo accounts.

## Run it

```bash
npm install
cp .env.example .env
# edit .env and set MONGODB_URI and SESSION_SECRET
npm run seed
npm run dev
```

`npm run seed` empties the users, events and RSVPs, then inserts two demo users, eight events and five RSVPs.

## Try it with curl

Run these in Git Bash.

The security headers. `X-Powered-By` is gone, and `Content-Security-Policy`, `X-Content-Type-Options` and `Strict-Transport-Security` are there:

```bash
curl -I http://localhost:4000/api/health
```

The login rate limit. Tries 1 to 5 answer 401 and the 6th answers 429:

```bash
for i in 1 2 3 4 5 6; do
  curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:4000/api/auth/login -H "Content-Type: application/json" -d '{"email":"ava@example.com","password":"wrong"}'
done
```

Restart the API to start the count over.

The body limit. A 20kb body answers 413:

```bash
node -e "console.log(JSON.stringify({ title: 'x'.repeat(20000) }))" > big.json
curl -i -X POST http://localhost:4000/api/events -H "Content-Type: application/json" --data-binary @big.json
rm big.json
```

The Week 11 login requests still work:

```bash
curl -i -c ava.txt -X POST http://localhost:4000/api/auth/login -H "Content-Type: application/json" -d '{"email":"ava@example.com","password":"campus-demo-ava"}'
curl -i -b ava.txt http://localhost:4000/api/auth/me
curl -i -b ava.txt -X POST http://localhost:4000/api/auth/logout
```

Delete `ava.txt` when you're done: it holds a working login.

## Files to look at

| File | What it shows |
|---|---|
| `src/app.js` | `app.use(helmet())` first, and `limit: '10kb'` on both body parsers |
| `src/middleware/rate-limit.js` | `rateLimit()` with `windowMs`, `limit` and a JSON `message` |
| `src/routes/auth.routes.js` | `loginLimiter` on register and login |
| `src/routes/admin.routes.js` | `loginLimiter` on the admin login form |
| `src/middleware/error-handler.js` | 413 for a body over the limit |
| `public/js/events-page.js` | The script that used to be inside `public/index.html`, moved out because helmet blocks inline scripts |
| `src/session.js` | The API won't start without `SESSION_SECRET` (from Week 11) |
