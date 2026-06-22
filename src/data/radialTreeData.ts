// Radial Career Tree data — 28 nodes laid out in 4 quadrants around F0.
// Frontend-only model. Progress persisted in localStorage by useRadialProgress.

import {
  Compass, Star, Search, BookOpen, Zap, Globe, Trophy,
  Wifi, Globe2, PenLine, Presentation, Users, Building2,
  Brain, RefreshCw, ClipboardList, Wrench, CheckSquare, Ghost,
  Target, BarChart2, TrendingUp, Lightbulb, PieChart, Eye,
  MessageSquare, Heart, Sparkles, BarChart, Rocket, Crown,
  type LucideIcon,
} from "lucide-react";

export type RadialPath = "IDENTITY" | "VANGUARD" | "GHOST" | "ORACLE" | "SECRET" | "NONE";
export type RadialNodeType = "start" | "normal" | "notable" | "boss" | "secret" | "legendary";
export type RadialAttr = "PR" | "MP" | "CO" | "EJ" | "VE" | "LI" | "AD" | "IS" | "PC";

export const ATTR_LABELS: Record<RadialAttr, string> = {
  PR: "Propósito",
  MP: "Marca Personal",
  CO: "Comunicación",
  EJ: "Ejecución",
  VE: "Visión Estratégica",
  LI: "Liderazgo",
  AD: "Adaptabilidad",
  IS: "Influencia Social",
  PC: "Pensamiento Crítico",
};

export const PATH_COLORS_RADIAL: Record<RadialPath, string> = {
  IDENTITY: "#F43F5E",
  VANGUARD: "#2563EB",
  GHOST: "#7C3AED",
  ORACLE: "#10B981",
  SECRET: "#F5A623",
  NONE: "#F5A623",
};

export interface RadialNode {
  id: string;
  name: string;
  path: RadialPath;
  type: RadialNodeType;
  x: number;
  y: number;
  xp: number;
  timeMin: number;
  description: string;
  attributes: Partial<Record<RadialAttr, number>>;
  requires: string[];
  unlocks: string[];
  isSecret: boolean;
  icon: LucideIcon;
  color: string; // path color, or override for secrets
  traitName?: string;
  traitEffect?: string;
}

// Scale hand-tuned SQL coords so the canvas breathes
const S = 1.45;
const p = (x: number, y: number): { x: number; y: number } => ({ x: x * S, y: y * S });

const mk = (
  id: string, name: string, path: RadialPath, type: RadialNodeType,
  pos: { x: number; y: number }, xp: number, timeMin: number,
  description: string, attributes: Partial<Record<RadialAttr, number>>,
  requires: string[], unlocks: string[], icon: LucideIcon,
  extras: { isSecret?: boolean; color?: string; traitName?: string; traitEffect?: string } = {},
): RadialNode => ({
  id, name, path, type, x: pos.x, y: pos.y, xp, timeMin, description,
  attributes, requires, unlocks, icon,
  isSecret: extras.isSecret ?? false,
  color: extras.color ?? PATH_COLORS_RADIAL[path],
  traitName: extras.traitName,
  traitEffect: extras.traitEffect,
});

export const RADIAL_NODES: RadialNode[] = [
  // FASE 0 — Centro
  mk("F0", "Quiz de Arquetipo", "NONE", "start", p(0, 0), 50, 10,
    "Identifica tu perfil base y punto de partida.",
    { PR: 2, MP: 1 }, [], ["I-1", "V-1", "G-1", "O-1"], Compass),

  // IDENTITY ↖
  mk("I-1", "La Estrella del Norte", "IDENTITY", "normal", p(-180, -100), 50, 30,
    "Las 4 distinciones: trabajo, rol, profesión, carrera.",
    { PR: 2, MP: 1 }, ["F0"], ["I-2", "I-3"], Star),
  mk("I-2", "Diagnóstico de Contexto", "IDENTITY", "notable", p(-280, -200), 90, 45,
    "Autoevaluación de valor diferencial en el mercado actual.",
    { PR: 4, PC: 3, MP: 2 }, ["I-1"], ["I-3", "I-4", "S-1"], Search),
  mk("I-3", "Narrativa Personal", "IDENTITY", "notable", p(-350, -120), 90, 50,
    "Construye tu relato: Origen + Transformación + Dirección.",
    { MP: 5, CO: 3, PR: 2 }, ["I-2"], ["I-4", "I-5", "S-2"], BookOpen),
  mk("I-4", "Mapeo de Motivación", "IDENTITY", "normal", p(-420, -220), 50, 40,
    "Identifica energizers y drainers profesionales.",
    { PR: 2, AD: 1, IS: 1 }, ["I-2", "I-3"], ["I-BOSS"], Zap),
  mk("I-5", "Presencia Digital", "IDENTITY", "normal", p(-380, -60), 50, 35,
    "LinkedIn optimization y huella digital profesional.",
    { MP: 2, CO: 1 }, ["I-3"], ["I-BOSS", "S-3"], Globe),
  mk("I-BOSS", "La Estrella Consolidada", "IDENTITY", "boss", p(-500, -150), 200, 90,
    "Integra todo en un Perfil de Identidad Profesional.",
    {}, ["I-4", "I-5"], [], Trophy,
    { traitName: "Brújula Interna", traitEffect: "+10% XP en nodos de Identidad." }),

  // VANGUARD ↗
  mk("V-1", "La Infraestructura", "VANGUARD", "normal", p(180, -100), 50, 30,
    "Diagnóstico de nivel de inglés profesional actual.",
    { CO: 2, AD: 1 }, ["F0"], ["V-2", "V-3"], Wifi),
  mk("V-2", "Contexto Global", "VANGUARD", "notable", p(280, -200), 90, 45,
    "Diferencias culturales en comunicación profesional.",
    { CO: 4, AD: 3, IS: 2 }, ["V-1"], ["V-3", "V-4", "S-1"], Globe2),
  mk("V-3", "Business Writing", "VANGUARD", "normal", p(350, -120), 50, 40,
    "Emails, mensajes y documentos profesionales en inglés.",
    { CO: 2, MP: 2 }, ["V-2"], ["V-4", "V-5", "S-3"], PenLine),
  mk("V-4", "Presentaciones Globales", "VANGUARD", "notable", p(420, -220), 90, 60,
    "Presentaciones para audiencias internacionales.",
    { CO: 5, LI: 3, MP: 2 }, ["V-3"], ["V-BOSS", "S-4"], Presentation),
  mk("V-5", "Facilitación de Reuniones", "VANGUARD", "normal", p(380, -60), 50, 35,
    "Lidera meetings multiculturales en inglés.",
    { CO: 2, LI: 1, IS: 1 }, ["V-3"], ["V-BOSS"], Users),
  mk("V-BOSS", "El Arquitecto de Vanguardia", "VANGUARD", "boss", p(500, -150), 200, 90,
    "Simulación completa de interacción profesional internacional.",
    {}, ["V-4", "V-5"], [], Building2,
    { traitName: "Pasaporte Global", traitEffect: "Desbloquea side-quests internacionales." }),

  // GHOST ↙
  mk("G-1", "El Sabio Activo", "GHOST", "normal", p(-180, 100), 50, 30,
    "Diagnóstico de estilo de trabajo y productividad actual.",
    { EJ: 2, AD: 1 }, ["F0"], ["G-2", "G-3", "S-2"], Brain),
  mk("G-2", "Agile Fundamentals", "GHOST", "notable", p(-280, 200), 90, 50,
    "Metodologías ágiles para trabajo individual y en equipo.",
    { EJ: 4, AD: 3, LI: 2 }, ["G-1"], ["G-3", "G-4"], RefreshCw),
  mk("G-3", "Gestión de Proyectos", "GHOST", "normal", p(-350, 120), 50, 40,
    "Frameworks para planificar y entregar proyectos.",
    { EJ: 2, PC: 2 }, ["G-2"], ["G-4", "G-5", "S-5"], ClipboardList),
  mk("G-4", "No-Code Tools", "GHOST", "normal", p(-420, 220), 50, 45,
    "Herramientas de productividad y automatización.",
    { EJ: 2, AD: 1, PC: 1 }, ["G-3"], ["G-BOSS"], Wrench),
  mk("G-5", "Quality Assurance", "GHOST", "notable", p(-380, 60), 90, 50,
    "Sistemas de revisión y mejora continua de entregables.",
    { EJ: 5, PC: 3, LI: 2 }, ["G-3"], ["G-BOSS", "S-6"], CheckSquare),
  mk("G-BOSS", "El Operador Fantasma", "GHOST", "boss", p(-500, 150), 200, 90,
    "Sistema de trabajo documentado y replicable.",
    {}, ["G-4", "G-5"], [], Ghost,
    { traitName: "Mano Invisible", traitEffect: "+15% XP en nodos de ejecución." }),

  // ORACLE ↘
  mk("O-1", "Estrategia Base", "ORACLE", "normal", p(180, 100), 50, 30,
    "Fundamentos de pensamiento estratégico aplicado a la carrera.",
    { VE: 2, PC: 1 }, ["F0"], ["O-2", "O-3"], Target),
  mk("O-2", "Market Research", "ORACLE", "notable", p(280, 200), 90, 55,
    "Investiga industrias, roles y tendencias del mercado.",
    { VE: 4, PC: 3, AD: 2 }, ["O-1"], ["O-3", "O-4", "S-5"], BarChart2),
  mk("O-3", "Data Analysis Básico", "ORACLE", "normal", p(350, 120), 50, 45,
    "Interpreta métricas y datos para decisiones informadas.",
    { PC: 2, VE: 2 }, ["O-2"], ["O-4", "O-5", "S-4"], TrendingUp),
  mk("O-4", "Strategic Thinking", "ORACLE", "notable", p(420, 220), 90, 60,
    "Frameworks de toma de decisiones de alto impacto.",
    { VE: 5, LI: 3, PC: 2 }, ["O-3"], ["O-BOSS", "S-6"], Lightbulb),
  mk("O-5", "Business Intelligence", "ORACLE", "normal", p(380, 60), 50, 40,
    "Herramientas y dashboards para monitorear el mercado.",
    { VE: 2, PC: 1, IS: 1 }, ["O-3"], ["O-BOSS"], PieChart),
  mk("O-BOSS", "El Visionario Oracle", "ORACLE", "boss", p(500, 150), 200, 90,
    "Análisis estratégico completo del mercado objetivo.",
    {}, ["O-4", "O-5"], [], Eye,
    { traitName: "Ojo del Halcón", traitEffect: "+10% XP global por insight estratégico." }),

  // SECRETOS
  mk("S-1", "Storytelling Internacional", "SECRET", "secret", p(0, -280), 130, 60,
    "Narrativa personal en inglés para audiencias globales.",
    { CO: 5, MP: 4, IS: 3 }, ["I-2", "V-2"], ["S-7"], MessageSquare,
    { isSecret: true, color: "#F43F5E" }),
  mk("S-2", "El Ejecutor Auténtico", "SECRET", "secret", p(-280, 0), 130, 60,
    "Alinea identidad con sistema de trabajo propio.",
    { PR: 5, EJ: 4, MP: 3 }, ["I-3", "G-1"], [], Heart,
    { isSecret: true, color: "#7C3AED" }),
  mk("S-3", "Personal Brand Online", "SECRET", "secret", p(100, -240), 130, 70,
    "Presencia digital en inglés coherente y magnética.",
    { MP: 6, CO: 4, IS: 2 }, ["I-5", "V-3"], ["S-7"], Sparkles,
    { isSecret: true, color: "#F43F5E" }),
  mk("S-4", "Data Storytelling", "SECRET", "secret", p(280, 0), 130, 65,
    "Comunica datos e insights de forma persuasiva.",
    { CO: 5, PC: 4, VE: 3 }, ["V-4", "O-3"], [], BarChart,
    { isSecret: true, color: "#2563EB" }),
  mk("S-5", "Strategic Execution", "SECRET", "secret", p(-100, 280), 130, 70,
    "Convierte visión estratégica en sistemas de ejecución.",
    { EJ: 5, VE: 4, PC: 3 }, ["G-3", "O-2"], [], Rocket,
    { isSecret: true, color: "#7C3AED" }),
  mk("S-6", "Liderazgo de Alto Impacto", "SECRET", "secret", p(100, 280), 130, 75,
    "Excelencia en ejecución con pensamiento estratégico.",
    { LI: 6, EJ: 4, VE: 4 }, ["G-5", "O-4"], [], Crown,
    { isSecret: true, color: "#10B981" }),
  mk("S-7", "El Profesional Global", "SECRET", "legendary", p(0, -400), 250, 90,
    "El arquetipo del profesional LATAM en el mercado global.",
    { IS: 8, MP: 6, CO: 5, PR: 4 }, ["S-1", "S-3"], [], Star,
    { isSecret: true, color: "#F5A623" }),
];

export const RADIAL_NODE_MAP: Record<string, RadialNode> = Object.fromEntries(
  RADIAL_NODES.map((n) => [n.id, n]),
);

export type SecretState = "invisible" | "visible_locked" | "unlocked";

export function getSecretState(node: RadialNode, completed: Set<string>): SecretState {
  if (!node.isSecret) return "unlocked";
  const have = node.requires.filter((r) => completed.has(r)).length;
  if (have === 0) return "invisible";
  if (have < node.requires.length) return "visible_locked";
  return "unlocked";
}

export function isNodeAvailable(node: RadialNode, completed: Set<string>): boolean {
  if (node.id === "F0") return true;
  if (node.requires.length === 0) return true;
  if (node.isSecret) return getSecretState(node, completed) === "unlocked";
  // For non-secret, available if AT LEAST one prerequisite completed (loose unlock to mirror RPG feel)
  return node.requires.some((r) => completed.has(r));
}
