import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";

export type NotificationItem = {
  id: string;
  user_id: string;
  type: "achievement" | "reminder";
  category: string;
  title: string;
  message: string;
  action_url: string | null;
  icon: string | null;
  metadata: Record<string, unknown>;
  read_at: string | null;
  dismissed_at: string | null;
  created_at: string;
};

export function useNotifications() {
  const { user, isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchNotifications = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .is("dismissed_at", null)
      .order("created_at", { ascending: false })
      .limit(20);
    if (!error && data) setNotifications(data as NotificationItem[]);
    setLoading(false);
  }, [user]);

  // Initial fetch + reminder generation
  useEffect(() => {
    if (!isAuthenticated || !user) {
      setNotifications([]);
      return;
    }
    (async () => {
      try {
        await supabase.rpc("generate_reminders_for_user");
      } catch (e) {
        console.warn("generate_reminders_for_user failed", e);
      }
      await fetchNotifications();
    })();
  }, [isAuthenticated, user, fetchNotifications]);

  // Realtime — depend only on user.id to avoid resubscribing on every fetchNotifications change
  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel(`notifications:${user.id}:${Math.random().toString(36).slice(2)}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchNotifications();
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const unreadCount = notifications.filter((n) => !n.read_at).length;

  const markRead = useCallback(async (id: string) => {
    await supabase.rpc("mark_notification_read", { _id: id });
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read_at: n.read_at ?? new Date().toISOString() } : n))
    );
  }, []);

  const dismiss = useCallback(async (id: string) => {
    await supabase.rpc("dismiss_notification", { _id: id });
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const markAllRead = useCallback(async () => {
    await supabase.rpc("mark_all_notifications_read");
    const now = new Date().toISOString();
    setNotifications((prev) => prev.map((n) => ({ ...n, read_at: n.read_at ?? now })));
  }, []);

  return { notifications, unreadCount, loading, markRead, dismiss, markAllRead, refresh: fetchNotifications };
}
