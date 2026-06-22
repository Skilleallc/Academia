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
          className="relative text-slate-200 hover:text-white hover:bg-white/10"
          aria-label="Notificaciones"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
              style={{
                background: "linear-gradient(135deg, #F5A623 0%, #e8920f 100%)",
                boxShadow: "0 0 8px rgba(245,166,35,0.6)",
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
        className="w-[360px] p-0 border-white/10"
        style={{ background: "#1a1f2e", color: "#e2e8f0" }}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Bell size={16} style={{ color: "#7EC8E3" }} />
            <h3 className="text-sm font-semibold text-white">Notificaciones</h3>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-xs flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
            >
              <CheckCheck size={14} />
              Marcar todas
            </button>
          )}
        </div>

        <ScrollArea className="max-h-[420px]">
          {notifications.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <Bell size={32} className="mx-auto mb-3 text-slate-500" />
              <p className="text-sm text-slate-400">Sin novedades por ahora</p>
              <p className="text-xs text-slate-500 mt-1">
                Tus logros y recordatorios aparecerán acá.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/5">
              {notifications.map((n) => {
                const Icon = (n.icon && ICON_MAP[n.icon]) || Bell;
                const isReminder = n.type === "reminder";
                const accent = isReminder ? "#F5A623" : "#7EC8E3";
                const unread = !n.read_at;
                return (
                  <li
                    key={n.id}
                    className={cn(
                      "px-4 py-3 transition-colors hover:bg-white/5 group",
                      unread && "bg-white/[0.03]"
                    )}
                  >
                    <div className="flex gap-3">
                      <div
                        className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                        style={{
                          background: `${accent}22`,
                          border: `1px solid ${accent}44`,
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-white leading-tight">
                            {n.title}
                          </p>
                          <button
                            onClick={() => dismiss(n.id)}
                            className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-white transition-opacity"
                            aria-label="Descartar"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                          {n.message}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[10px] text-slate-500">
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
                              className="text-xs text-slate-400 hover:text-white"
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
