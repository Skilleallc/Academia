
REVOKE SELECT ON public.notifications FROM anon;

REVOKE EXECUTE ON FUNCTION public.mark_notification_read(uuid) FROM anon, public;
REVOKE EXECUTE ON FUNCTION public.dismiss_notification(uuid) FROM anon, public;
REVOKE EXECUTE ON FUNCTION public.mark_all_notifications_read() FROM anon, public;
REVOKE EXECUTE ON FUNCTION public.generate_reminders_for_user() FROM anon, public;
REVOKE EXECUTE ON FUNCTION public._notify_level_up() FROM anon, public;
REVOKE EXECUTE ON FUNCTION public._notify_trait_unlocked() FROM anon, public;
REVOKE EXECUTE ON FUNCTION public._notify_boss_completed() FROM anon, public;
REVOKE EXECUTE ON FUNCTION public._notify_node_completed() FROM anon, public;

GRANT EXECUTE ON FUNCTION public.mark_notification_read(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.dismiss_notification(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.mark_all_notifications_read() TO authenticated;
GRANT EXECUTE ON FUNCTION public.generate_reminders_for_user() TO authenticated;
