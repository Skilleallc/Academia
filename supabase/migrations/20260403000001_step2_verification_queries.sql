-- Step 2 verification queries (run after migration on Supabase/Postgres)

-- 1) New tables exist
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN (
    'user_node_progress',
    'user_boss_progress',
    'user_phase_progress',
    'dimension_events',
    'role_market_benchmarks'
  )
ORDER BY table_name;

-- 2) Profiles fields + defaults
SELECT column_name, data_type, column_default, is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'profiles'
  AND column_name IN (
    'archetype','chosen_class','current_phase','total_xp','streak_current','streak_longest','streak_multiplier','last_activity_at',
    'dim_market_readiness','dim_global_fluency','dim_self_knowledge','dim_execution_capital','dim_specialization_depth','dim_technical_capital',
    'dim_tc_it_foundations','dim_tc_tool_stack','dim_tc_stack_relevance',
    'dim_consistency','dim_resilience','dim_ownership',
    'tc_quiz_completed','tc_quiz_completed_at','target_role_id','tool_proficiency','dimensions_updated_at','behavioral_report_unlocked'
  )
ORDER BY column_name;

-- 3) Seeded benchmarks rows
SELECT id, label, required_tools
FROM public.role_market_benchmarks
ORDER BY id;

-- 4) RLS active on new tables
SELECT relname AS table_name, relrowsecurity AS rls_enabled
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public'
  AND relname IN (
    'user_node_progress',
    'user_boss_progress',
    'user_phase_progress',
    'dimension_events',
    'role_market_benchmarks'
  )
ORDER BY relname;

-- 5) Policies on new tables
SELECT schemaname, tablename, policyname, roles, cmd
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename IN (
    'user_node_progress',
    'user_boss_progress',
    'user_phase_progress',
    'dimension_events',
    'role_market_benchmarks'
  )
ORDER BY tablename, policyname;

-- 6) Optional: inspect profile defaults on an existing test user
-- Replace with a real user id in your project
-- SELECT id, current_phase, total_xp, streak_current, streak_longest, streak_multiplier,
--        dim_market_readiness, dim_global_fluency, dim_self_knowledge, dim_execution_capital,
--        dim_specialization_depth, dim_technical_capital, dim_tc_it_foundations,
--        dim_tc_tool_stack, dim_tc_stack_relevance, dim_consistency, dim_resilience, dim_ownership,
--        tc_quiz_completed, tool_proficiency, behavioral_report_unlocked
-- FROM public.profiles
-- WHERE id = '<test-user-uuid>';
