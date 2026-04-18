import React from "react";
import { TreeNode, NodeStatus, PathId, PATH_COLORS } from "@/data/careerTreeData";

interface PathEmblemProps {
  pathId: PathId;
  pathName: string;
  bossNode: TreeNode;
  status: NodeStatus; // boss status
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

// ─── EMBLEM ICONS — unique mythic SVG per path ───
// Rendered inside a <g> centered at (0,0). Caller translates.
function EmblemIcon({ pathId, color }: { pathId: PathId; color: string }) {
  const stroke = color;
  const fill = hexToRgba(color, 0.18);

  switch (pathId) {
    case "archetype":
      // Eye of Awakening — eye with rays
      return (
        <g>
          <ellipse cx={0} cy={0} rx={14} ry={7} fill={fill} stroke={stroke} strokeWidth={1.4} />
          <circle cx={0} cy={0} r={4} fill={stroke} />
          <circle cx={0} cy={0} r={1.5} fill="#FFF8E1" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (Math.PI * 2 * i) / 8;
            return (
              <line key={i}
                x1={Math.cos(a) * 18} y1={Math.sin(a) * 18}
                x2={Math.cos(a) * 24} y2={Math.sin(a) * 24}
                stroke={stroke} strokeWidth={1.2} strokeLinecap="round"
              />
            );
          })}
        </g>
      );
    case "identity":
      // Mirror Mask — split mask (Identity = self)
      return (
        <g>
          <path d="M 0 -16 C -10 -16 -14 -8 -14 0 C -14 10 -8 16 0 16 Z" fill={fill} stroke={stroke} strokeWidth={1.4} />
          <path d="M 0 -16 C 10 -16 14 -8 14 0 C 14 10 8 16 0 16 Z" fill={hexToRgba(color, 0.05)} stroke={stroke} strokeWidth={1.4} strokeDasharray="2 2" />
          <circle cx={-5} cy={-3} r={1.5} fill={stroke} />
          <circle cx={5} cy={-3} r={1.5} fill={stroke} />
          <line x1={0} y1={-16} x2={0} y2={16} stroke={stroke} strokeWidth={0.8} opacity={0.6} />
        </g>
      );
    case "vanguard":
      // Compass Rose — global navigation
      return (
        <g>
          <circle cx={0} cy={0} r={15} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <circle cx={0} cy={0} r={11} fill="none" stroke={stroke} strokeWidth={0.5} opacity={0.5} />
          <polygon points="0,-14 3,0 0,14 -3,0" fill={stroke} />
          <polygon points="-14,0 0,3 14,0 0,-3" fill={hexToRgba(color, 0.6)} />
          <circle cx={0} cy={0} r={2} fill="#fff" />
        </g>
      );
    case "ghost":
      // Phantom Sigil — hooded figure / wisp
      return (
        <g>
          <path d="M 0 -16 C -10 -16 -12 -6 -12 4 C -12 10 -8 14 0 14 C 8 14 12 10 12 4 C 12 -6 10 -16 0 -16 Z"
            fill={fill} stroke={stroke} strokeWidth={1.4} />
          <ellipse cx={-4} cy={-2} rx={1.5} ry={2.5} fill={stroke} />
          <ellipse cx={4} cy={-2} rx={1.5} ry={2.5} fill={stroke} />
          <path d="M -10 14 Q -6 18 -2 14 Q 2 18 6 14 Q 10 18 10 14" fill="none" stroke={stroke} strokeWidth={1.2} />
        </g>
      );
    case "oracle":
      // All-seeing flame — third eye in flame
      return (
        <g>
          <path d="M 0 -16 C -8 -8 -10 0 -10 6 C -10 12 -5 16 0 16 C 5 16 10 12 10 6 C 10 0 8 -8 0 -16 Z"
            fill={fill} stroke={stroke} strokeWidth={1.4} />
          <ellipse cx={0} cy={2} rx={6} ry={3.5} fill="#0A0005" stroke={stroke} strokeWidth={0.8} />
          <circle cx={0} cy={2} r={2} fill={stroke} />
          <circle cx={0} cy={2} r={0.8} fill="#FFF8E1" />
        </g>
      );
    case "nav_productivity":
      // Hourglass of Focus
      return (
        <g>
          <path d="M -10 -14 L 10 -14 L 0 0 L 10 14 L -10 14 L 0 0 Z" fill={fill} stroke={stroke} strokeWidth={1.4} />
          <line x1={-10} y1={-14} x2={10} y2={-14} stroke={stroke} strokeWidth={2} />
          <line x1={-10} y1={14} x2={10} y2={14} stroke={stroke} strokeWidth={2} />
          <circle cx={0} cy={6} r={1.5} fill={stroke} />
        </g>
      );
    case "nav_communication":
      // Speech rune — tongue of fire
      return (
        <g>
          <path d="M -14 -8 Q -14 -14 -8 -14 L 8 -14 Q 14 -14 14 -8 L 14 4 Q 14 10 8 10 L -2 10 L -8 16 L -8 10 Q -14 10 -14 4 Z"
            fill={fill} stroke={stroke} strokeWidth={1.4} />
          <line x1={-6} y1={-4} x2={6} y2={-4} stroke={stroke} strokeWidth={1.2} />
          <line x1={-6} y1={0} x2={6} y2={0} stroke={stroke} strokeWidth={1.2} />
          <line x1={-6} y1={4} x2={2} y2={4} stroke={stroke} strokeWidth={1.2} />
        </g>
      );
    case "nav_collaboration":
      // Triskele — three interlocked
      return (
        <g>
          {[0, 120, 240].map((deg) => {
            const r = (deg * Math.PI) / 180;
            const cx = Math.cos(r - Math.PI / 2) * 7;
            const cy = Math.sin(r - Math.PI / 2) * 7;
            return <circle key={deg} cx={cx} cy={cy} r={7} fill={fill} stroke={stroke} strokeWidth={1.4} />;
          })}
          <circle cx={0} cy={0} r={2} fill={stroke} />
        </g>
      );
    case "nav_sage":
      // Lotus — wisdom / calm
      return (
        <g>
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const r = (deg * Math.PI) / 180;
            return (
              <ellipse key={deg}
                cx={0} cy={-8}
                rx={4} ry={9}
                fill={fill} stroke={stroke} strokeWidth={1.2}
                transform={`rotate(${deg})`}
              />
            );
          })}
          <circle cx={0} cy={0} r={3} fill={stroke} />
        </g>
      );
    case "arch_hunter":
      // Crosshair Fang — predator
      return (
        <g>
          <circle cx={0} cy={0} r={14} fill={fill} stroke={stroke} strokeWidth={1.4} />
          <circle cx={0} cy={0} r={4} fill="none" stroke={stroke} strokeWidth={1.2} />
          <line x1={-16} y1={0} x2={-6} y2={0} stroke={stroke} strokeWidth={1.4} />
          <line x1={6} y1={0} x2={16} y2={0} stroke={stroke} strokeWidth={1.4} />
          <line x1={0} y1={-16} x2={0} y2={-6} stroke={stroke} strokeWidth={1.4} />
          <line x1={0} y1={6} x2={0} y2={16} stroke={stroke} strokeWidth={1.4} />
          <circle cx={0} cy={0} r={1.5} fill={stroke} />
        </g>
      );
    case "arch_synthesizer":
      // Atom / synthesis orbits
      return (
        <g>
          <ellipse cx={0} cy={0} rx={15} ry={6} fill="none" stroke={stroke} strokeWidth={1.2} />
          <ellipse cx={0} cy={0} rx={15} ry={6} fill="none" stroke={stroke} strokeWidth={1.2} transform="rotate(60)" />
          <ellipse cx={0} cy={0} rx={15} ry={6} fill="none" stroke={stroke} strokeWidth={1.2} transform="rotate(-60)" />
          <circle cx={0} cy={0} r={4} fill={fill} stroke={stroke} strokeWidth={1.4} />
          <circle cx={0} cy={0} r={1.5} fill={stroke} />
        </g>
      );
    case "arch_protocol":
      // Hexagonal sigil — system / protocol
      return (
        <g>
          <polygon points="0,-15 13,-7.5 13,7.5 0,15 -13,7.5 -13,-7.5" fill={fill} stroke={stroke} strokeWidth={1.4} />
          <polygon points="0,-9 7.8,-4.5 7.8,4.5 0,9 -7.8,4.5 -7.8,-4.5" fill="none" stroke={stroke} strokeWidth={0.8} opacity={0.6} />
          <line x1={0} y1={-15} x2={0} y2={-9} stroke={stroke} strokeWidth={0.8} />
          <line x1={13} y1={-7.5} x2={7.8} y2={-4.5} stroke={stroke} strokeWidth={0.8} />
          <line x1={13} y1={7.5} x2={7.8} y2={4.5} stroke={stroke} strokeWidth={0.8} />
          <line x1={0} y1={15} x2={0} y2={9} stroke={stroke} strokeWidth={0.8} />
          <line x1={-13} y1={7.5} x2={-7.8} y2={4.5} stroke={stroke} strokeWidth={0.8} />
          <line x1={-13} y1={-7.5} x2={-7.8} y2={-4.5} stroke={stroke} strokeWidth={0.8} />
          <circle cx={0} cy={0} r={2} fill={stroke} />
        </g>
      );
    case "arch_strategy":
      // Chess king crown
      return (
        <g>
          <path d="M -12 14 L 12 14 L 14 4 L 8 6 L 6 -4 L 0 -2 L -6 -4 L -8 6 L -14 4 Z"
            fill={fill} stroke={stroke} strokeWidth={1.4} />
          <line x1={0} y1={-2} x2={0} y2={-12} stroke={stroke} strokeWidth={1.4} />
          <line x1={-3} y1={-8} x2={3} y2={-8} stroke={stroke} strokeWidth={1.4} />
          <rect x={-12} y={14} width={24} height={2.5} fill={stroke} />
        </g>
      );
    default:
      return <circle cx={0} cy={0} r={12} fill={fill} stroke={stroke} strokeWidth={1.4} />;
  }
}

const PathEmblem: React.FC<PathEmblemProps> = ({
  pathId, pathName, bossNode, status, isInSelectedPath, selectedPath, centerX, centerY,
}) => {
  const color = PATH_COLORS[pathId] || "#888";

  // Position: extend outward from canvas center past the boss by ~70px
  const bossScreenX = centerX + bossNode.x;
  const bossScreenY = centerY + bossNode.y;
  const dx = bossNode.x;
  const dy = bossNode.y;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const offset = 75;
  const ex = bossScreenX + (dx / len) * offset;
  const ey = bossScreenY + (dy / len) * offset;

  // Visual state
  const isCompleted = status === "completed";
  const isAvailable = status === "available";
  const isLocked = status === "locked";

  let opacity = 1;
  if (isLocked) opacity = 0.4;
  if (selectedPath && !isInSelectedPath) opacity *= 0.25;

  const glow = isCompleted
    ? `drop-shadow(0 0 14px ${hexToRgba(color, 0.85)}) drop-shadow(0 0 28px ${hexToRgba(color, 0.4)})`
    : isAvailable
      ? `drop-shadow(0 0 8px ${hexToRgba(color, 0.5)})`
      : "none";

  // Outer frame: laurel ring
  const ringR = 28;

  return (
    <g
      style={{
        opacity,
        transition: "opacity 0.3s ease",
        pointerEvents: "none",
      }}
      transform={`translate(${ex}, ${ey})`}
    >
      {/* Backdrop disc */}
      <circle
        cx={0} cy={0} r={ringR + 4}
        fill="rgba(5,5,10,0.85)"
        stroke={hexToRgba(color, isLocked ? 0.2 : 0.5)}
        strokeWidth={1}
        strokeDasharray={isLocked ? "3 4" : "none"}
      />

      {/* Laurel / ornamental ring */}
      <g style={{ filter: glow }}>
        <circle
          cx={0} cy={0} r={ringR}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
          opacity={isLocked ? 0.4 : 0.9}
        />
        {/* Decorative spokes */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (Math.PI * 2 * i) / 12;
          const r1 = ringR;
          const r2 = ringR + 3;
          return (
            <line key={i}
              x1={Math.cos(a) * r1} y1={Math.sin(a) * r1}
              x2={Math.cos(a) * r2} y2={Math.sin(a) * r2}
              stroke={color}
              strokeWidth={1}
              opacity={isLocked ? 0.3 : 0.7}
            />
          );
        })}

        {/* Rotating outer halo for completed */}
        {isCompleted && (
          <circle cx={0} cy={0} r={ringR + 7} fill="none" stroke={hexToRgba(color, 0.4)} strokeWidth={0.8} strokeDasharray="2 4">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="40s" repeatCount="indefinite" />
          </circle>
        )}
      </g>

      {/* Themed icon */}
      <g style={{ filter: glow, opacity: isLocked ? 0.55 : 1 }}>
        <EmblemIcon pathId={pathId} color={color} />
      </g>

      {/* Lock overlay if locked */}
      {isLocked && (
        <g opacity={0.7}>
          <circle cx={0} cy={0} r={9} fill="rgba(5,5,10,0.85)" stroke="#666" strokeWidth={0.8} />
          <text x={0} y={3.5} textAnchor="middle" fontSize={11} fill="#888">🔒</text>
        </g>
      )}

      {/* Banner / label below */}
      <g transform={`translate(0, ${ringR + 18})`}>
        <rect
          x={-44} y={-9} width={88} height={18} rx={2}
          fill="rgba(5,5,10,0.9)"
          stroke={hexToRgba(color, isLocked ? 0.3 : 0.7)}
          strokeWidth={1}
        />
        {/* Banner ornaments */}
        <polygon points={`-44,-9 -50,0 -44,9`} fill="rgba(5,5,10,0.9)" stroke={hexToRgba(color, isLocked ? 0.3 : 0.7)} strokeWidth={1} />
        <polygon points={`44,-9 50,0 44,9`} fill="rgba(5,5,10,0.9)" stroke={hexToRgba(color, isLocked ? 0.3 : 0.7)} strokeWidth={1} />
        <text
          x={0} y={3.5}
          textAnchor="middle"
          fontSize={9}
          fontWeight={700}
          letterSpacing={2}
          fill={isLocked ? "#888" : color}
          style={{ fontFamily: "Syne, sans-serif", textTransform: "uppercase" }}
        >
          {pathName}
        </text>
      </g>

      {/* Status star above for completed */}
      {isCompleted && (
        <g transform={`translate(0, ${-ringR - 12})`}>
          <text x={0} y={4} textAnchor="middle" fontSize={14} fill="#FFD700"
            style={{ filter: `drop-shadow(0 0 6px rgba(255,215,0,0.8))` }}>
            ★
          </text>
        </g>
      )}
    </g>
  );
};

export default PathEmblem;
