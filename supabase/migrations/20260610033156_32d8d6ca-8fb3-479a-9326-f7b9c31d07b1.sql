CREATE OR REPLACE FUNCTION public.get_weekly_leaderboard()
 RETURNS TABLE(user_id uuid, display_name text, current_level integer, weekly_xp bigint)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT
    x.user_id,
    COALESCE(p.username, 'Usuario') AS display_name,
    COALESCE(ue.current_level, 1) AS current_level,
    COALESCE(SUM(x.final_xp), 0)::bigint AS weekly_xp
  FROM public.xp_transactions x
  LEFT JOIN public.profiles p ON p.id = x.user_id
  LEFT JOIN public.user_experience ue ON ue.user_id = x.user_id
  WHERE x.created_at >= date_trunc('week', now())
  GROUP BY x.user_id, p.username, ue.current_level
  ORDER BY weekly_xp DESC
  LIMIT 10;
$function$;