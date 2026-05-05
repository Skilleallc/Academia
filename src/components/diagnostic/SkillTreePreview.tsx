import React from "react";

/**
 * Componente decorativo y estático. No usa datos reales ni Supabase.
 * Muestra una vista previa "bloqueada" del árbol de habilidades.
 */
const PATHS = [
  { id: "IDENTITY", color: "#E91E63", angle: 225 }, // arriba-izquierda
  { id: "VANGUARD", color: "#00BCD4", angle: 315 }, // arriba-derecha
  { id: "GHOST",    color: "#9C27B0", angle: 135 }, // abajo-izquierda
  { id: "ORACLE",   color: "#FF9800", angle: 45 },  // abajo-derecha
];

const VIEW_W = 600;
const VIEW_H = 320;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2 + 20;

const polar = (angleDeg: number, r: number) => {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) };
};

const SkillTreePreview: React.FC = () => {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        background: "#080810",
        borderRadius: 12,
        height: 320,
      }}
    >
      <div className="block sm:hidden absolute inset-0" style={{ height: 260 }} />
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="hubGlow">
            <stop offset="0%" stopColor="#C8A96E" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#C8A96E" stopOpacity="0" />
          </radialGradient>
          <filter id="bossGlow">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <style>{`
            @keyframes bossPulse {
              0%, 100% { opacity: 0.5; }
              50% { opacity: 1; }
            }
            .boss-node { animation: bossPulse 3s ease-in-out infinite; transform-origin: center; }
            @media (prefers-reduced-motion: reduce) {
              .boss-node, .moving-particle { animation: none !important; }
            }
          `}</style>
        </defs>

        {/* Fase 0 — AWAKENING arriba */}
        <line
          x1={CX} y1={CY} x2={CX} y2={CY - 70}
          stroke="#C8A96E" strokeWidth="1" strokeDasharray="3 4" opacity="0.5"
        />
        <circle cx={CX} cy={CY - 70} r="7" fill="#C8A96E" opacity="0.9" />
        <text
          x={CX} y={CY - 85} textAnchor="middle"
          fill="#C8A96E" fontSize="7" fontFamily="Syne, sans-serif" letterSpacing="1"
        >
          AWAKENING
        </text>

        {/* Glow del hub */}
        <circle cx={CX} cy={CY} r="30" fill="url(#hubGlow)" />
        {/* Hub central */}
        <circle cx={CX} cy={CY} r="10" fill="#C8A96E" />

        {/* Ramas */}
        {PATHS.map((p) => {
          const end = polar(p.angle, 200);
          // control points para curva
          const c1 = polar(p.angle - 15, 80);
          const c2 = polar(p.angle + 5, 160);
          const path = `M ${CX} ${CY} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${end.x} ${end.y}`;

          // 3 nodos a lo largo (t=0.33, 0.55, 0.78)
          const nodePositions = [0.33, 0.55, 0.78].map((t) => {
            // aproximación lineal entre control y end (suficiente decorativo)
            const x = CX + (end.x - CX) * t;
            const y = CY + (end.y - CY) * t;
            return { x, y };
          });

          // label cerca del primer nodo
          const labelPos = polar(p.angle, 70);

          return (
            <g key={p.id}>
              <path
                d={path}
                fill="none"
                stroke={p.color}
                strokeOpacity="0.4"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                id={`path-${p.id}`}
              />

              <text
                x={labelPos.x} y={labelPos.y - 6}
                textAnchor="middle"
                fill={p.color} fillOpacity="0.6"
                fontSize="8" fontFamily="Syne, sans-serif" letterSpacing="1"
              >
                {p.id}
              </text>

              {nodePositions.map((n, i) => (
                <g key={i}>
                  <circle
                    cx={n.x} cy={n.y} r="5"
                    fill={p.color} fillOpacity="0.15"
                    stroke={p.color} strokeOpacity="0.4" strokeWidth="1"
                  />
                  <circle cx={n.x} cy={n.y} r="1.2" fill="#555" />
                </g>
              ))}

              {/* BOSS octagonal al final */}
              <g className="boss-node" style={{ transformOrigin: `${end.x}px ${end.y}px` }}>
                <polygon
                  points={(() => {
                    const r = 9;
                    return Array.from({ length: 8 }, (_, i) => {
                      const a = (Math.PI / 4) * i + Math.PI / 8;
                      return `${end.x + r * Math.cos(a)},${end.y + r * Math.sin(a)}`;
                    }).join(" ");
                  })()}
                  fill="rgba(255,152,0,0.1)"
                  stroke="rgba(255,152,0,0.5)"
                  strokeWidth="1"
                  filter="url(#bossGlow)"
                />
              </g>

              {/* Partícula viajera solo en IDENTITY */}
              {p.id === "IDENTITY" && (
                <circle r="3" fill="white" fillOpacity="0.4" className="moving-particle">
                  <animateMotion dur="4s" repeatCount="indefinite">
                    <mpath href={`#path-${p.id}`} />
                  </animateMotion>
                </circle>
              )}
            </g>
          );
        })}
      </svg>

      {/* Overlay inferior degradado */}
      <div
        className="absolute left-0 right-0 bottom-0 pointer-events-none"
        style={{
          height: "50%",
          background:
            "linear-gradient(to bottom, rgba(8,8,16,0) 0%, rgba(8,8,16,0.95) 80%)",
        }}
      />
      <div className="absolute left-0 right-0 bottom-4 text-center pointer-events-none">
        <p style={{ color: "#888", fontSize: 12 }}>
          🔒 Desbloquea tu árbol completo creando tu cuenta
        </p>
      </div>
    </div>
  );
};

export default SkillTreePreview;
