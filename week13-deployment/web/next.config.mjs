// Where the Express API runs. The value comes from web/.env on your computer,
// and from the project's Environment Variables on Vercel.
let API_ORIGIN = process.env.API_ORIGIN;
if (!API_ORIGIN) {
  // next build sets NODE_ENV to production. Without this check, a deployed app would quietly
  // send every /api request to localhost:4000, which doesn't exist on Vercel.
  if (process.env.NODE_ENV === 'production') {
    throw new Error('API_ORIGIN is not set. On Vercel, add it under Settings > Environment Variables, then redeploy.');
  }
  API_ORIGIN = 'http://localhost:4000';
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Stops `next dev` from writing AGENTS.md and CLAUDE.md (instructions for AI coding tools) into the project.
  agentRules: false,

  // The browser only talks to Next.js on port 3000. When it asks for /api/events,
  // the Next.js server passes the request on to the Express API on port 4000.
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: API_ORIGIN + '/api/:path*',
      },
    ];
  },
};

export default nextConfig;
