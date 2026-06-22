import React from "react";
import { Check, Map, List } from "lucide-react";
import {
  ALL_PATHS, NODE_MAP, PATH_COLORS, NodeStatus, PathId, TreeNode,
} from "@/data/careerTreeData";

// Paths principales (Fase 1) — los 4 core para el filtro visual
const CORE_PATHS: { id: PathId; label: string; sub: string }[] = [
  { id: "identity", label: "Identity", sub: "Marca Personal" },
  { id: "vanguard", label: "Vanguard", sub: "Comunicación Global" },
  { id: "ghost", label: "Ghost", sub: "Entrega y Ejecución" },
  { id: "oracle", label: "Oracle", sub: "Estrategia" },
];

export type TreeViewMode = "map" | "classic";

interface SkillTreeSidebarProps {
  currentPhase: number;
  totalXp: number;
  streak: number;
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  pathFilters: Record<PathId, boolean>;
  onTogglePathFilter: (id: PathId) => void;
  onEngageBoss: (node: TreeNode) => void;
  viewMode: TreeViewMode;
  onChangeView: (mode: TreeViewMode) => void;
}

export const SkillTreeSidebar: React.FC<SkillTreeSidebarProps> = ({
  nodeStatuses, pathFilters, onTogglePathFilter, viewMode, onChangeView,
}) => {
  return (
    <aside
      className="hidden lg:flex flex-shrink-0"
      style={{
        width: 220,
        background: "#FFFFFF",
        borderRight: "1px solid #E2E8F0",
        display: "flex",
        flexDirection: "column",
        padding: "16px",
        gap: "20px",
        overflowY: "auto",
      }}
    >
      {/* Toggle Mapa / Clásica */}
      <div
        style={{
          display: "flex",
          background: "#F1F5F9",
          borderRadius: 10,
          padding: 3,
          gap: 2,
        }}
      >
        <button
          onClick={() => onChangeView("map")}
          style={{
            flex: 1, padding: 7,
            borderRadius: 8, border: "none",
            fontSize: 12, fontWeight: 600,
            cursor: "pointer", transition: "all 0.2s",
            background: viewMode === "map" ? "#FFFFFF" : "transparent",
            color: viewMode === "map" ? "#0F172A" : "#64748B",
            boxShadow: viewMode === "map" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
            display: "flex", alignItems: "center",
            justifyContent: "center", gap: 5,
          }}
        >
          <Map size={13} />
          Mapa
        </button>
        <button
          onClick={() => onChangeView("classic")}
          style={{
            flex: 1, padding: 7,
            borderRadius: 8, border: "none",
            fontSize: 12, fontWeight: 600,
            cursor: "pointer", transition: "all 0.2s",
            background: viewMode === "classic" ? "#FFFFFF" : "transparent",
            color: viewMode === "classic" ? "#0F172A" : "#64748B",
            boxShadow: viewMode === "classic" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
            display: "flex", alignItems: "center",
            justifyContent: "center", gap: 5,
          }}
        >
          <List size={13} />
          Clásica
        </button>
      </div>

      {/* Progreso por Path */}
      <div>
        <div
          style={{
            fontSize: 10, fontWeight: 700, color: "#94A3B8",
            textTransform: "uppercase", letterSpacing: "0.07em",
            marginBottom: 12,
          }}
        >
          Progreso por Path
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {CORE_PATHS.map((p) => {
            const path = ALL_PATHS.find((x) => x.id === p.id);
            const total = path?.nodeIds.length ?? 0;
            const completed = path
              ? path.nodeIds.filter((id) => nodeStatuses[id] === "completed").length
              : 0;
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
            const color = PATH_COLORS[p.id];
            return (
              <div key={p.id}>
                <div
                  style={{
                    display: "flex", justifyContent: "space-between",
                    alignItems: "center", marginBottom: 5,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: color }} />
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#0F172A" }}>
                      {p.label}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 11, color: "#94A3B8" }}>
                      {completed}/{total}
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 700, color }}>
                      {pct}%
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    height: 4, background: "#F1F5F9",
                    borderRadius: 2, overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${pct}%`,
                      background: color,
                      borderRadius: 2,
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Separador */}
      <div style={{ height: 1, background: "#F1F5F9" }} />

      {/* Filtrar Paths */}
      <div>
        <div
          style={{
            fontSize: 10, fontWeight: 700, color: "#94A3B8",
            textTransform: "uppercase", letterSpacing: "0.07em",
            marginBottom: 12,
          }}
        >
          Filtrar Paths
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {CORE_PATHS.map((p) => {
            const color = PATH_COLORS[p.id];
            const checked = pathFilters[p.id] ?? true;
            return (
              <label
                key={p.id}
                style={{
                  display: "flex", alignItems: "center", gap: 9,
                  cursor: "pointer", padding: "6px 8px",
                  borderRadius: 8, transition: "background 0.15s",
                }}
                onClick={() => onTogglePathFilter(p.id)}
                onMouseOver={(e) => (e.currentTarget.style.background = "#F8FAFC")}
                onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <div
                  style={{
                    width: 16, height: 16,
                    borderRadius: 4, flexShrink: 0,
                    background: checked ? color : "#FFFFFF",
                    border: `2px solid ${checked ? color : "#CBD5E1"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.15s",
                  }}
                >
                  {checked && <Check size={10} color="white" strokeWidth={3} />}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#0F172A" }}>
                    {p.label}
                  </div>
                  <div
                    style={{
                      fontSize: 10, color: "#94A3B8",
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    }}
                  >
                    {p.sub}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default SkillTreeSidebar;
