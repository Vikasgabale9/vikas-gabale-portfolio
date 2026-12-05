# Portfolio analytics and admin

## Setup
1. Copy `.env.example` to `.env.local` for Vite and to `.env` for `vercel dev`. Fill in values locally; never commit them. In Vercel use Project → Settings → Environment Variables, adding `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for the frontend and `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `ADMIN_EMAIL`, and `RATE_LIMIT_SECRET` as server-only variables for Preview and Production. Do not add a `VITE_` prefix to server secrets.
2. Apply the reviewed SQL migration in `supabase/migrations/` to the Supabase project. This migration creates tables and private RPCs; it does not create an admin identity or alter/remove existing data.
3. Create the admin user manually in Supabase Auth (email/password; public registration stays disabled). Copy that Auth user's UUID into `public.admin_users` with the matching email, `role='admin'`, and `enabled=true`. `ADMIN_EMAIL` should match this account. Configure the Supabase Site URL and allowed redirect URL to include `https://www.vikasgabale.in/admin` and local `http://localhost:5173/admin`.
4. Install dependencies and run `npm run dev`, `npm test`, `npm run build`. Use `vercel dev` to exercise API functions locally; this repository does not include credentials and external database tests require the user-configured Supabase project.

## Routing
`vercel.json` rewrites only `/admin` and `/admin/*` to the Vite SPA shell. It has no `/api` rewrite, so `/api/...` continues resolving to Vercel Functions under the root `api/` directory. The standard Vite production output remains `dist`.

## Privacy and abuse limits
Analytics only starts after consent, uses random visitor/session UUIDs and server timestamps, excludes `/admin`, and stores no raw IP. Country/city are nullable in the schema and the UI reports unavailable when no trustworthy provider is configured. The durable SQL rate limiter stores an HMAC-derived identifier for a short window; set a strong private `RATE_LIMIT_SECRET`. Contact submissions are private and use field limits, a honeypot, a UUID idempotency key and a persistent cooldown. Rate limiting reduces abuse but cannot make public analytics immune to forged requests.
