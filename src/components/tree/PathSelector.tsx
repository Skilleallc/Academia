import React from "react";
import { ALL_PATHS, PHASES, PATH_COLORS, PathId, NodeStatus } from "@/data/careerTreeData";
import {
  Select, SelectContent, SelectGroup, SelectItem, SelectLabel,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";

const hexToRgba = (hex: string, a: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
};

interface Props {
  selectedPath: PathId | null;
  onSelectPath: (id: PathId | null) => void;
  unlockedPhases: Set<number>;
  nodeStatuses: Record<string, NodeStatus>;
  className?: string;
}

const PathSelector: React.FC<Props> = ({
  selectedPath, onSelectPath, unlockedPhases, nodeStatuses, className,
}) => {
  const activePathColor = selectedPath ? PATH_COLORS[selectedPath] : "#9999BB";

  return (
    <div
      className={className}
      data-no-pan
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      style={{
        background: "rgba(8,8,15,0.92)",
        border: "1px solid #1A1A2E",
        borderRadius: 8,
        padding: 8,
        backdropFilter: "blur(8px)",
        width: 240,
      }}
    >
      <label
        htmlFor="path-select"
        style={{
          display: "block",
          fontFamily: "Syne, sans-serif",
          fontSize: 9,
          fontWeight: 700,
          color: "#9999BB",
          letterSpacing: 1.5,
          marginBottom: 5,
        }}
      >
        ILUMINAR CAMINO
      </label>
      <div className="relative">
        <Select
          value={selectedPath ?? "__all__"}
          onValueChange={(v) => onSelectPath((v === "__all__" ? null : v) as PathId | null)}
        >
          <SelectTrigger
            id="path-select"
            className="w-full h-9 rounded-md"
            style={{
              background: "#10101C",
              border: `1px solid ${selectedPath ? hexToRgba(activePathColor, 0.5) : "#1F1F35"}`,
              color: "#E8E8F0",
              fontFamily: "Syne, sans-serif",
              fontWeight: 600,
              fontSize: 12,
              paddingLeft: 28,
            }}
          >
            <span
              aria-hidden
              className="absolute top-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{
                left: 10,
                width: 10,
                height: 10,
                background: activePathColor,
                boxShadow: selectedPath ? `0 0 8px ${hexToRgba(activePathColor, 0.7)}` : "none",
              }}
            />
            <SelectValue placeholder="Todos los caminos" />
          </SelectTrigger>
          <SelectContent
            position="popper"
            sideOffset={6}
            align="end"
            className="z-[60] max-h-[60vh]"
            style={{ background: "#10101C", border: "1px solid #1F1F35", color: "#E8E8F0" }}
          >
            <SelectItem value="__all__">Todos los caminos</SelectItem>
            {PHASES.map((phase) => {
              const phasePaths = ALL_PATHS.filter((p) => p.phase === phase.phase);
              const unlocked = unlockedPhases.has(phase.phase);
              return (
                <SelectGroup key={phase.phase}>
                  <SelectLabel style={{ color: "#9999BB", fontSize: 10, letterSpacing: 1 }}>
                    {unlocked ? "" : "🔒 "}Fase {phase.phase} — {phase.name}
                  </SelectLabel>
                  {phasePaths.map((p) => {
                    const completed = p.nodeIds.filter((id) => nodeStatuses[id] === "completed").length;
                    return (
                      <SelectItem key={p.id} value={p.id} disabled={!unlocked}>
                        {p.name} · {completed}/{p.nodeIds.length}
                      </SelectItem>
                    );
                  })}
                </SelectGroup>
              );
            })}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default PathSelector;
