# Lilland patch: auth gate + M-Pesa + admin + theme fix
1. Unzip over your project root (same folder structure). Overwrites: lib/events.ts, app/demos/restaurant/page.tsx.
2. npm install @supabase/ssr @supabase/supabase-js
3. node scripts/apply-patch.mjs
4. Supabase: run supabase/schema.sql; copy keys into .env.local (see .env.additions)
5. npm run typecheck ; npm run lint ; npm test ; npm run build
