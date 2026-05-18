-- Prevent users from self-elevating account_type via direct UPDATE.
-- Only service_role (used by trusted server-side code / future edge functions) can change account_type.
CREATE OR REPLACE FUNCTION public.prevent_account_type_self_elevation()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.account_type IS DISTINCT FROM OLD.account_type
     AND current_setting('request.jwt.claims', true)::jsonb->>'role' <> 'service_role' THEN
    RAISE EXCEPTION 'account_type can only be changed by service role';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_prevent_account_type_self_elevation ON public.profiles;
CREATE TRIGGER trg_prevent_account_type_self_elevation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_account_type_self_elevation();