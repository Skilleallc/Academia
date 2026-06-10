import React, { useEffect, useState } from "react";
import { Trophy, X } from "lucide-react";
import { getWeeklyLeaderboard, LeaderboardEntry } from "@/services/leaderboardService";

interface Props {
  open: boolean;
  onClose: () => void;
  currentUserId?: string;
}

const MEDALS: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

const LeaderboardRow: React.FC<{ rank: number; entry: LeaderboardEntry; isCurrentUser: boolean }> = ({
  rank, entry, isCurrentUser,
}) => (
  <div
    className="flex items-center gap-3 px-3 py-2.5 rounded-lg"
    style={{
      background: isCurrentUser ? "rgba(245,166,35,0.10)" : "rgba(255,255,255,0.03)",
      border: isCurrentUser ? "1px solid rgba(245,166,35,0.35)" : "1px solid rgba(255,255,255,0.06)",
    }}
  >
    <div className="w-7 flex items-center justify-center">
      {rank <= 3 ? (
        <span style={{ fontSize: 20 }}>{MEDALS[rank]}</span>
      ) : (
        <span style={{ color: "#9999BB", fontSize: 13, fontWeight: 700 }}>{rank}</span>
      )}
    </div>
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
      style={{
        background: "linear-gradient(135deg, rgba(245,166,35,0.25), rgba(99,102,241,0.25))",
        color: "#E8E8F0",
        fontWeight: 700,
        fontSize: 14,
      }}
    >
      {entry.displayName.charAt(0).toUpperCase()}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-1.5">
        <span className="truncate" style={{ color: "#E8E8F0", fontSize: 13, fontWeight: 600 }}>
          {entry.displayName}
        </span>
        {isCurrentUser && (
          <span
            className="px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wide"
            style={{ background: "rgba(245,166,35,0.25)", color: "#F5A623" }}
          >
            TÚ
          </span>
        )}
      </div>
      <div style={{ color: "#6666AA", fontSize: 10 }}>Nivel {entry.currentLevel}</div>
    </div>
    <div className="text-right">
      <div style={{ color: "#F5A623", fontSize: 14, fontWeight: 700, lineHeight: 1 }}>
        {entry.weeklyXp.toLocaleString()}
      </div>
      <div style={{ color: "#6666AA", fontSize: 9, fontWeight: 600, letterSpacing: 1 }}>XP</div>
    </div>
  </div>
);

const WeeklyLeaderboardModal: React.FC<Props> = ({ open, onClose, currentUserId }) => {
  const [data, setData] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    getWeeklyLeaderboard()
      .then(setData)
      .finally(() => setLoading(false));
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40"
        style={{ background: "rgba(5,5,8,0.55)", backdropFilter: "blur(2px)" }}
        onClick={onClose}
      />
      <div
        className="leaderboard-modal fixed z-50 w-[92vw] max-w-md rounded-2xl shadow-2xl"
        style={{
          top: "50%",
          left: "50%",
          background: "linear-gradient(180deg, #0F1424 0%, #0A0E1C 100%)",
          border: "1px solid rgba(245,166,35,0.25)",
        }}
      >
        <div className="flex items-start justify-between p-4 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(245,166,35,0.15)", border: "1px solid rgba(245,166,35,0.35)" }}
            >
              <Trophy className="h-5 w-5" style={{ color: "#F5A623" }} />
            </div>
            <div>
              <div style={{ color: "#E8E8F0", fontSize: 15, fontWeight: 700 }}>Top Semanal</div>
              <div style={{ color: "#9999BB", fontSize: 11 }}>XP ganado esta semana</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" style={{ color: "#9999BB" }} />
          </button>
        </div>

        <div className="p-3 space-y-1.5 max-h-[60vh] overflow-y-auto">
          {loading && (
            <div className="py-8 text-center" style={{ color: "#6666AA", fontSize: 12 }}>
              Cargando ranking...
            </div>
          )}
          {!loading && data.length === 0 && (
            <div className="py-8 text-center" style={{ color: "#6666AA", fontSize: 12 }}>
              Aún no hay XP registrado esta semana.
            </div>
          )}
          {!loading &&
            data.map((entry, i) => (
              <LeaderboardRow
                key={entry.userId}
                rank={i + 1}
                entry={entry}
                isCurrentUser={entry.userId === currentUserId}
              />
            ))}
        </div>

        <div className="px-4 py-2.5 border-t text-center" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <span style={{ color: "#6666AA", fontSize: 10, fontStyle: "italic" }}>
            Se reinicia cada lunes · Solo referencial
          </span>
        </div>
      </div>
    </>
  );
};

export default WeeklyLeaderboardModal;
