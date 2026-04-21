ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS diagnostic_baseline_market_readiness double precision DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS diagnostic_baseline_global_fluency double precision DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS diagnostic_baseline_self_knowledge double precision DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS diagnostic_baseline_execution_capital double precision DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS diagnostic_baseline_technical_capital double precision DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS diagnostic_baseline_consistency double precision DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS diagnostic_baseline_resilience double precision DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS diagnostic_baseline_ownership double precision DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS diagnostic_baseline_saved_at timestamptz DEFAULT NULL;