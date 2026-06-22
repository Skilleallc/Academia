import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Trophy,
  Swords,
  Sparkles,
  Target,
  Clock,
  Flame,
  CheckCheck,
  X,
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useNotifications, type NotificationItem } from "@/hooks/useNotifications";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Trophy,
  Swords,
  Sparkles,
  Target,
  Clock,
  Flame,
  Bell,
};

function timeAgo(iso: string): string {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "ahora";
  if (diff < 3600) return `hace ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `hace ${Math.floor(diff / 3600)} h`;
  const d = Math.floor(diff / 86400);
  return `hace ${d} día${d === 1 ? "" : "s"}`;
}

const NotificationBell = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { notifications, unreadCount, markRead, dismiss, markAllRead } = useNotifications();

  const handleGo = async (n: NotificationItem) => {
    await markRead(n.id);
    if (n.action_url) {
      setOpen(false);
      navigate(n.action_url);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative text-foreground hover:bg-muted"
          aria-label="Notificaciones"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
              style={{
                background: "var(--amber-primary)",
                boxShadow: "0 0 8px rgba(245,158,11,0.45)",
              }}
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-[360px] p-0"
        style={{
          background: "var(--bg-primary)",
          color: "var(--text-primary)",
          border: "1px solid var(--border-light)",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{ borderBottom: "1px solid var(--border-light)" }}
        >
          <div className="flex items-center gap-2">
            <Bell size={16} style={{ color: "var(--blue-primary)" }} />
            <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              Notificaciones
            </h3>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-xs flex items-center gap-1 transition-colors"
              style={{ color: "var(--text-secondary)" }}
            >
              <CheckCheck size={14} />
              Marcar todas
            </button>
          )}
        </div>

        <ScrollArea className="max-h-[420px]">
          {notifications.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <Bell size={32} className="mx-auto mb-3" style={{ color: "var(--text-tertiary)" }} />
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                Sin novedades por ahora
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-tertiary)" }}>
                Tus logros y recordatorios aparecerán acá.
              </p>
            </div>
          ) : (
            <ul style={{ borderColor: "var(--border-light)" }}>
              {notifications.map((n) => {
                const Icon = (n.icon && ICON_MAP[n.icon]) || Bell;
                const isReminder = n.type === "reminder";
                const accent = isReminder ? "var(--amber-primary)" : "var(--blue-primary)";
                const accentSoft = isReminder ? "var(--amber-soft)" : "var(--blue-soft)";
                const accentBorder = isReminder ? "var(--amber-border)" : "var(--blue-border)";
                const unread = !n.read_at;
                return (
                  <li
                    key={n.id}
                    className={cn("px-4 py-3 transition-colors group")}
                    style={{
                      borderTop: "1px solid var(--border-light)",
                      background: unread ? "var(--bg-secondary)" : "transparent",
                    }}
                  >
                    <div className="flex gap-3">
                      <div
                        className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                        style={{
                          background: accentSoft,
                          border: `1px solid ${accentBorder}`,
                          color: accent,
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>
                            {n.title}
                          </p>
                          <button
                            onClick={() => dismiss(n.id)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            style={{ color: "var(--text-tertiary)" }}
                            aria-label="Descartar"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <p className="text-xs mt-0.5 leading-snug" style={{ color: "var(--text-secondary)" }}>
                          {n.message}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>
                            {timeAgo(n.created_at)}
                          </span>
                          {n.action_url && (
                            <button
                              onClick={() => handleGo(n)}
                              className="text-xs font-semibold px-2 py-0.5 rounded transition-colors"
                              style={{ color: accent }}
                            >
                              Ir →
                            </button>
                          )}
                          {!n.action_url && unread && (
                            <button
                              onClick={() => markRead(n.id)}
                              className="text-xs hover:underline"
                              style={{ color: "var(--text-secondary)" }}
                            >
                              Marcar leída
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default NotificationBell;

