

## Plan: Apply Career Tree Migration and Fix Client Configuration

### Current State
- The 5 new Career Tree tables (`user_node_progress`, `user_boss_progress`, `user_phase_progress`, `dimension_events`, `role_market_benchmarks`) do **not** exist in the database
- The ~25 new `profiles` columns (archetype, dimensions, streaks, etc.) have **not** been added
- The Supabase client uses hardcoded URL/key instead of environment variables
- No runtime errors detected currently (React #130 error may have been resolved in a previous session)

### Step 1: Apply Career Tree Schema Migration

Run the full SQL from `20260403000000_career_tree_phase_schema.sql` as a database migration. This will:

- Add 25+ columns to `profiles` (archetype, chosen_class, current_phase, total_xp, streak fields, 9 dimension scores, technical assessment metadata)
- Create 5 new tables with proper constraints and unique indexes
- Enable RLS on all new tables
- Create per-user CRUD policies + service_role full-access policies
- Seed `role_market_benchmarks` with 5 initial roles (idempotent via ON CONFLICT)

### Step 2: Update Supabase Client

Modify `src/integrations/supabase/client.ts` to use `import.meta.env.VITE_SUPABASE_URL` and `import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY` instead of hardcoded strings. This follows best practices and ensures the client stays in sync with environment configuration.

### Step 3: Verify

After migration, run verification queries to confirm:
- All 5 new tables exist
- New `profiles` columns are present
- RLS policies are active on each table
- `role_market_benchmarks` has 5 seeded rows

### Notes
- The React #130 error is not currently reproducing. If it reappears after these changes, we will trace it through the component tree.
- The migration SQL uses `IF NOT EXISTS` and `DROP POLICY IF EXISTS` guards, making it safe to run.

