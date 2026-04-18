import React from "react";
import { TreeNode, PATH_COLORS, DIMENSION_MAP } from "@/data/careerTreeData";
import { X, Crown, Swords, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BossModalProps {
  node: TreeNode;
  status: "locked" | "available" | "completed";
  sideQuestPending?: boolean;
  missingRequirements?: { phaseLocked: boolean; missingNodes: { id: string; title: string }[] };
  onEngage: () => void;
  onClose: () => void;
}

const hexToRgba = (hex: string, a: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
};

const BossModal: React.FC<BossModalProps> = ({ node, status, sideQuestPending, missingRequirements, onEngage, onClose }) => {
  const pathColor = PATH_COLORS[node.pathId] || "#FF9800";
  const isCompleted = status === "completed";
  const isLocked = status === "locked";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[520px] mx-4 rounded-lg overflow-hidden animate-scale-in"
        style={{
          background: "#0A0005",
          border: `1px solid ${isCompleted ? "#FFD700" : isLocked ? "#444466" : "#FF9800"}`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top color bar */}
        <div style={{ height: 4, background: pathColor }} />

        {/* Close */}
        <button className="absolute top-3 right-3 p-1" onClick={onClose}>
          <X className="h-4 w-4" style={{ color: "#6666AA" }} />
        </button>

        {/* Header */}
        <div className="flex flex-col items-center pt-6 pb-4">
          <div
            className="flex items-center justify-center rounded-full mb-3"
            style={{
              width: 56, height: 56,
              background: isCompleted
                ? "radial-gradient(circle, rgba(255,215,0,0.3), transparent)"
                : isLocked
                ? "radial-gradient(circle, rgba(102,102,170,0.25), transparent)"
                : "radial-gradient(circle, rgba(255,152,0,0.3), transparent)",
            }}
          >
            {isCompleted ? (
              <Crown className="h-8 w-8" style={{ color: "#FFD700" }} />
            ) : isLocked ? (
              <Lock className="h-7 w-7" style={{ color: "#9999BB" }} />
            ) : (
              <Swords className="h-8 w-8" style={{ color: "#FF9800" }} />
            )}
          </div>
          <span
            style={{
              fontSize: 9,
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              color: isCompleted ? "#FFD700" : isLocked ? "#9999BB" : "#FF9800",
              letterSpacing: 3,
              textTransform: "uppercase" as const,
            }}
          >
            {isCompleted ? "BOSS DERROTADO" : isLocked ? "BOSS BLOQUEADO" : "BOSS ENCOUNTER"}
          </span>
        </div>

        {/* Body */}
        <div className="px-6 pb-6">
          <h2
            className="text-center mb-4"
            style={{
              fontFamily: "Syne, Georgia, serif",
              fontWeight: 800,
              fontSize: 24,
              color: "#E8E8F0",
            }}
          >
            "{node.title}"
          </h2>

          <div style={{ height: 1, background: "rgba(255,152,0,0.3)", marginBottom: 16 }} />

          <p style={{ fontSize: 14, color: "#9999BB", lineHeight: 1.6, marginBottom: 20 }}>
            {node.description}
          </p>

          {node.bossPrompt && (
            <div className="mb-4">
              <span style={{ fontSize: 9, color: "#FF9800", letterSpacing: 2, fontWeight: 700 }}>
                PARA GANAR
              </span>
              <p style={{ fontSize: 13, color: "#E8E8F0", marginTop: 4 }}>
                {node.bossPrompt}
              </p>
            </div>
          )}

          {/* Rewards */}
          <div className="mb-4">
            <div style={{ fontSize: 20, color: "#69F0AE", fontWeight: 700, marginBottom: 8 }}>
              +{node.xp} XP
            </div>
            {node.dimensionDeltas.map((d, i) => (
              <div key={i} style={{ fontSize: 12, color: "#69F0AE", marginBottom: 2 }}>
                ↑ {DIMENSION_MAP[d.dimension]?.label || d.dimension} +{d.delta}
              </div>
            ))}
          </div>

          {/* Side quest info */}
          {node.sideQuestTitle && !isCompleted && (
            <div className="mb-5 p-3 rounded" style={{ background: "rgba(206,147,216,0.06)", border: "1px solid rgba(206,147,216,0.15)" }}>
              <span style={{ fontSize: 9, color: "#CE93D8", letterSpacing: 2, fontWeight: 700 }}>
                SIDE QUEST
              </span>
              <p style={{ fontSize: 12, color: "#9999BB", marginTop: 4 }}>
                {node.sideQuestTitle}
              </p>
              <p style={{ fontSize: 11, color: "#6666AA", marginTop: 4 }}>
                No pierdes tu progreso — completarás el Side Quest antes de reintentar
              </p>
            </div>
          )}

          {/* Locked: requisitos faltantes */}
          {isLocked && missingRequirements && (
            <div
              className="mb-4 p-3 rounded"
              style={{
                background: "rgba(102,102,170,0.08)",
                border: "1px dashed rgba(102,102,170,0.3)",
              }}
            >
              <span style={{ fontSize: 9, color: "#9999BB", letterSpacing: 2, fontWeight: 700 }}>
                REQUISITOS PARA DESBLOQUEAR
              </span>
              {missingRequirements.phaseLocked && (
                <p style={{ fontSize: 12, color: "#9999BB", marginTop: 6 }}>
                  • La Fase aún no está desbloqueada
                </p>
              )}
              {missingRequirements.missingNodes.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {missingRequirements.missingNodes.map((m) => (
                    <li key={m.id} style={{ fontSize: 12, color: "#E8E8F0" }}>
                      • {m.title}
                    </li>
                  ))}
                </ul>
              )}
              {!missingRequirements.phaseLocked && missingRequirements.missingNodes.length === 0 && (
                <p style={{ fontSize: 12, color: "#9999BB", marginTop: 6 }}>
                  Aún no cumples las condiciones para enfrentar este Boss.
                </p>
              )}
            </div>
          )}

          {/* Buttons */}
          {isCompleted ? (
            <Button
              className="w-full"
              variant="outline"
              style={{ borderColor: "rgba(255,152,0,0.3)", color: "#FF9800" }}
              onClick={onClose}
            >
              Volver al mapa
            </Button>
          ) : isLocked ? (
            <Button
              className="w-full"
              variant="outline"
              style={{ borderColor: "rgba(102,102,170,0.4)", color: "#9999BB" }}
              onClick={onClose}
            >
              Volver al mapa
            </Button>
          ) : (
            <div className="space-y-2">
              {sideQuestPending ? (
                <Button
                  className="w-full"
                  style={{ background: "#CE93D8", color: "#000" }}
                  onClick={onEngage}
                >
                  Completar Side Quest primero
                </Button>
              ) : (
                <Button
                  className="w-full font-bold"
                  style={{ background: "#FF9800", color: "#000", fontFamily: "Syne, sans-serif" }}
                  onClick={onEngage}
                >
                  Enfrentar Boss
                </Button>
              )}
              <Button
                className="w-full"
                variant="outline"
                style={{ borderColor: "rgba(255,152,0,0.3)", color: hexToRgba("#FF9800", 0.7) }}
                onClick={onClose}
              >
                Volver al mapa
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BossModal;
