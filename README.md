# MSQUARED Boutique source handoff

Vite + vanilla JavaScript + Supabase. Brand palette: MSQUARED pink/magenta, black and white. Currency: KES.

## Run locally
- Install Node.js 20+
- `npm install`
- `npm run dev`

## Supabase safety
The project URL and publishable/anon key are intended for browser use. Never put a Supabase service-role key in frontend code or commit it. Verify the connected database schema, RLS policies, `invite-staff` Edge Function and `complete_pos_sale` RPC before live use.

## Important
This is a source handoff of the current dashboard direction, not a production certification. Some staff invitation and advanced workflows require final integration and acceptance testing against the actual Supabase schema.
