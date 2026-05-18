import React from "react";
import { TreeNode, NodeStatus, PathId, PATH_COLORS } from "@/data/careerTreeData";

interface PathEmblemProps {
  pathId: PathId;
  pathName: string;
  bossNode: TreeNode;
  status: NodeStatus;
  isInSelectedPath: boolean;
  selectedPath: PathId | null;
  centerX: number;
  centerY: number;
}

function hexToRgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ─── Icono simple y legible por path ───
export function EmblemIcon({ pathId, color }: { pathId: PathId; color: string }) {
  const stroke = color;
  const fill = hexToRgba(color, 0.22);
  const sw = 1.6;

  switch (pathId) {
    case "archetype":
      // Estrella de 4 puntas (despertar)
      return (
        <g>
          <path d="M 0 -14 L 3.5 -3.5 L 14 0 L 3.5 3.5 L 0 14 L -3.5 3.5 L -14 0 L -3.5 -3.5 Z"
            fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={0} cy={0} r={2.5} fill={stroke} />
        </g>
      );
    case "identity":
      // Diamante (identidad / núcleo)
      return (
        <g>
          <path d="M 0 -13 L 11 0 L 0 13 L -11 0 Z" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <path d="M 0 -13 L 4 -4 L 11 0 L 4 4 L 0 13 L -4 4 L -11 0 L -4 -4 Z" fill="none" stroke={stroke} strokeWidth={0.9} opacity={0.6} />
        </g>
      );
    case "vanguard":
      // Brújula
      return (
        <g>
          <circle cx={0} cy={0} r={13} fill={fill} stroke={stroke} strokeWidth={sw} />
          <polygon points="0,-11 3,0 0,11 -3,0" fill={stroke} />
          <circle cx={0} cy={0} r={1.8} fill="#fff" />
        </g>
      );
    case "ghost":
      // Gota / silueta
      return (
        <g>
          <path d="M 0 -13 C -9 -13 -11 -3 -11 4 C -11 10 -6 13 0 13 C 6 13 11 10 11 4 C 11 -3 9 -13 0 -13 Z"
            fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={0} cy={1} r={2.5} fill={stroke} />
        </g>
      );
    case "oracle":
      // Llama / ojo
      return (
        <g>
          <path d="M 0 -13 C -7 -6 -9 0 -9 5 C -9 11 -4 13 0 13 C 4 13 9 11 9 5 C 9 0 7 -6 0 -13 Z"
            fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={0} cy={3} r={3} fill={stroke} />
        </g>
      );
    case "nav_productivity":
      // Reloj de arena
      return (
        <g>
          <path d="M -10 -12 L 10 -12 L 0 0 L 10 12 L -10 12 L 0 0 Z" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
        </g>
      );
    case "nav_communication":
      // Bocadillo
      return (
        <g>
          <path d="M -12 -8 Q -12 -13 -7 -13 L 7 -13 Q 12 -13 12 -8 L 12 4 Q 12 9 7 9 L -2 9 L -7 14 L -7 9 Q -12 9 -12 4 Z"
            fill={fill} stroke={stroke} strokeWidth={sw} />
        </g>
      );
    case "nav_collaboration":
      // Tres círculos
      return (
        <g>
          {[0, 120, 240].map((deg) => {
            const r = (deg * Math.PI) / 180;
            const cx = Math.cos(r - Math.PI / 2) * 6;
            const cy = Math.sin(r - Math.PI / 2) * 6;
            return <circle key={deg} cx={cx} cy={cy} r={6} fill={fill} stroke={stroke} strokeWidth={sw} />;
          })}
        </g>
      );
    case "nav_sage":
      // Loto simple
      return (
        <g>
          {[-30, 0, 30].map((deg) => (
            <ellipse key={deg} cx={0} cy={-4} rx={4} ry={10} fill={fill} stroke={stroke} strokeWidth={sw} transform={`rotate(${deg})`} />
          ))}
          <path d="M -12 8 Q 0 14 12 8" fill="none" stroke={stroke} strokeWidth={sw} />
        </g>
      );
    case "arch_hunter":
      // Diana
      return (
        <g>
          <circle cx={0} cy={0} r={12} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={0} cy={0} r={6} fill="none" stroke={stroke} strokeWidth={1.2} />
          <circle cx={0} cy={0} r={2} fill={stroke} />
        </g>
      );
    case "arch_synthesizer":
      // Átomo
      return (
        <g>
          <ellipse cx={0} cy={0} rx={13} ry={5} fill="none" stroke={stroke} strokeWidth={sw} />
          <ellipse cx={0} cy={0} rx={13} ry={5} fill="none" stroke={stroke} strokeWidth={sw} transform="rotate(60)" />
          <ellipse cx={0} cy={0} rx={13} ry={5} fill="none" stroke={stroke} strokeWidth={sw} transform="rotate(-60)" />
          <circle cx={0} cy={0} r={3} fill={stroke} />
        </g>
      );
    case "arch_protocol":
      // Hexágono
      return (
        <g>
          <polygon points="0,-13 11,-6.5 11,6.5 0,13 -11,6.5 -11,-6.5" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={0} cy={0} r={2.5} fill={stroke} />
        </g>
      );
    case "arch_strategy":
      // Corona simple
      return (
        <g>
          <path d="M -12 8 L -10 -8 L -4 0 L 0 -10 L 4 0 L 10 -8 L 12 8 Z"
            fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <rect x={-12} y={9} width={24} height={3} fill={stroke} />
        </g>
      );
    default:
      return <circle cx={0} cy={0} r={11} fill={fill} stroke={stroke} strokeWidth={sw} />;
  }
}

const PathEmblem: React.FC<PathEmblemProps> = ({
  pathId, pathName, bossNode, status, isInSelectedPath, selectedPath, centerX, centerY,
}) => {
  const color = PATH_COLORS[pathId] || "#888";

  const bossScreenX = centerX + bossNode.x;
  const bossScreenY = centerY + bossNode.y;
  const dx = bossNode.x;
  const dy = bossNode.y;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const offset = 78;
  const ex = bossScreenX + (dx / len) * offset;
  const ey = bossScreenY + (dy / len) * offset;

  const isCompleted = status === "completed";
  const isAvailable = status === "available";
  const isLocked = status === "locked";

  let opacity = 1;
  if (isLocked) opacity = 0.45;
  if (selectedPath && !isInSelectedPath) opacity *= 0.25;

  const glow = isCompleted
    ? `drop-shadow(0 0 12px ${hexToRgba(color, 0.8)})`
    : isAvailable
      ? `drop-shadow(0 0 6px ${hexToRgba(color, 0.45)})`
      : "none";

  const ringR = 24;

  return (
    <g
      style={{ opacity, transition: "opacity 0.3s ease", pointerEvents: "none" }}
      transform={`translate(${ex}, ${ey})`}
    >
      {/* Disco de fondo */}
      <circle
        cx={0} cy={0} r={ringR + 3}
        fill="rgba(8,8,16,0.92)"
        stroke={hexToRgba(color, isLocked ? 0.25 : 0.55)}
        strokeWidth={1}
      />

      {/* Anillo principal */}
      <g style={{ filter: glow }}>
        <circle
          cx={0} cy={0} r={ringR}
          fill="none"
          stroke={color}
          strokeWidth={1.4}
          opacity={isLocked ? 0.5 : 1}
        />
        {isCompleted && (
          <circle cx={0} cy={0} r={ringR + 5} fill="none" stroke={hexToRgba(color, 0.45)} strokeWidth={0.8} strokeDasharray="3 5">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="40s" repeatCount="indefinite" />
          </circle>
        )}
      </g>

      {/* Icono */}
      <g style={{ filter: glow, opacity: isLocked ? 0.55 : 1 }}>
        <EmblemIcon pathId={pathId} color={color} />
      </g>

      {/* Lock overlay */}
      {isLocked && (
        <g opacity={0.85}>
          <circle cx={0} cy={0} r={8} fill="rgba(8,8,16,0.92)" stroke="#666" strokeWidth={0.8} />
          <text x={0} y={3} textAnchor="middle" fontSize={10} fill="#999">🔒</text>
        </g>
      )}

      {/* Etiqueta inferior — ancho dinámico según el texto */}
      {(() => {
        const label = (pathName || "").toUpperCase();
        const charW = 6.2; // ancho aprox por carácter a fontSize 9 + letterSpacing 1.2
        const padX = 14;
        const width = Math.max(70, Math.ceil(label.length * charW) + padX * 2);
        return (
          <g transform={`translate(0, ${ringR + 16})`}>
            <rect
              x={-width / 2} y={-9} width={width} height={18} rx={9}
              fill="rgba(8,8,16,0.92)"
              stroke={hexToRgba(color, isLocked ? 0.3 : 0.7)}
              strokeWidth={1}
            />
            <text
              x={0} y={3.5}
              textAnchor="middle"
              fontSize={9}
              fontWeight={700}
              letterSpacing={1.2}
              fill={isLocked ? "#888" : color}
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              {label}
            </text>
          </g>
        );
      })()}

      {/* Estrella si está completo (badge sobre el anillo) */}
      {isCompleted && (
        <g transform={`translate(0, ${-ringR})`}>
          <circle cx={0} cy={0} r={6} fill="rgba(8,8,16,0.95)" stroke="#FFD700" strokeWidth={1} />
          <text x={0} y={3} textAnchor="middle" fontSize={8} fill="#FFD700"
            style={{ filter: `drop-shadow(0 0 3px rgba(255,215,0,0.7))` }}>
            ★
          </text>
        </g>
      )}
    </g>
  );
};

export default PathEmblem;
