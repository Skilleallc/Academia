// Career Tree data constants — all phases, paths, nodes, bosses

export type PhaseKey = 0 | 1 | 2 | 3;
export type NodeType = "standard" | "keystone" | "boss" | "phase_hub" | "passive";
export type NodeStatus = "locked" | "available" | "completed";
export type PathId =
  | "archetype"
  | "identity" | "vanguard" | "ghost" | "oracle"
  | "nav_productivity" | "nav_communication" | "nav_collaboration" | "nav_sage"
  | "arch_hunter" | "arch_synthesizer" | "arch_protocol" | "arch_strategy"
  | "guild";
export type ClassChoice = "navigator" | "architect";

export interface DimensionDelta {
  dimension: string;
  delta: number;
}

export interface TreeNode {
  id: string;
  title: string;
  description: string;
  type: NodeType;
  pathId: PathId;
  phase: PhaseKey;
  x: number;
  y: number;
  xp: number;
  unlocks: string[];
  requires: string[];
  dimensionDeltas: DimensionDelta[];
  bossPrompt?: string;
  sideQuestId?: string;
  sideQuestTitle?: string;
  sideQuestXp?: number;
  activityType?: string;
}

export interface TreePath {
  id: PathId;
  name: string;
  color: string;
  phase: PhaseKey;
  classReq?: ClassChoice;
  nodeIds: string[];
  bossId: string;
}

export interface PhaseData {
  phase: PhaseKey;
  name: string;
  color: string;
  hubId: string;
  pathIds: PathId[];
  unlockCondition: string;
}

// ─── PHASE COLORS ───
export const PHASE_COLORS: Record<PhaseKey, string> = {
  0: "#C8A96E",
  1: "#4FC3F7",
  2: "#69F0AE",
  3: "#FF6B6B",
};

// Professional Gaming Aesthetic — rose / blue / violet / emerald
export const PATH_COLORS: Record<PathId, string> = {
  archetype: "#C8A96E",
  identity: "#F43F5E",  // rose-500
  vanguard: "#3B82F6",  // blue-500
  ghost: "#8B5CF6",     // violet-500
  oracle: "#10B981",    // emerald-500
  nav_productivity: "#3B82F6",
  nav_communication: "#3B82F6",
  nav_collaboration: "#3B82F6",
  nav_sage: "#3B82F6",
  arch_hunter: "#10B981",
  arch_synthesizer: "#10B981",
  arch_protocol: "#10B981",
  arch_strategy: "#10B981",
  guild: "#F43F5E",
};

// ─── SAGE PASSIVE ───
export const SAGE_PASSIVE_NODE: TreeNode = {
  id: "sage-passive",
  title: "Sage Passive",
  description: "Módulo de mindset que se activa en tu primer fallo de BOSS en Fase 1.",
  type: "passive",
  pathId: "identity",
  phase: 1,
  x: 80,
  y: 80,
  xp: 0,
  unlocks: [],
  requires: [],
  dimensionDeltas: [],
};

// ─── LAYOUT SPACING CONSTANTS ───
// Increased to decongest the tree center
export const PHASE0_VSPACING = 130;     // vertical gap between Phase 0 nodes (was 70)
export const P1_RADIAL_SPACING = 140;   // radial step Phase 1 (was 80)
export const P1_BOSS_STEPS = 7;          // boss distance multiplier (was 6)
export const P2_RADIAL_SPACING = 150;   // radial step Phase 2 — wider so 8 arms breathe
export const P2_BOSS_STEPS = 6;          // boss distance multiplier
export const P2_BASE_Y = 1250;           // base Y offset for Phase 2 cluster — extra gap from Phase 1

// ─── PHASE 0 NODES ───
const PHASE0_NODES: TreeNode[] = [
  {
    id: "hub-0",
    title: "FASE 0",
    description: "The Awakening — Tu despertar profesional.",
    type: "phase_hub",
    pathId: "archetype",
    phase: 0,
    x: 0, y: -50,
    xp: 0,
    unlocks: ["0-1"],
    requires: [],
    dimensionDeltas: [],
  },
  {
    id: "0-1",
    title: "Diagnóstico de Contexto",
    description: "Quiz de 5 preguntas de opción múltiple para evaluar tu situación actual.",
    type: "keystone",
    pathId: "archetype",
    phase: 0,
    x: 0, y: -50 - PHASE0_VSPACING,
    xp: 100,
    unlocks: ["0-2"],
    requires: ["hub-0"],
    dimensionDeltas: [],
    activityType: "quiz",
  },
  {
    id: "0-2",
    title: "Mapeo de Motivaciones",
    description: "8 ítems en escala Likert para mapear tus motivaciones.",
    type: "standard",
    pathId: "archetype",
    phase: 0,
    x: 0, y: -50 - PHASE0_VSPACING * 2,
    xp: 100,
    unlocks: ["0-3"],
    requires: ["0-1"],
    dimensionDeltas: [],
    activityType: "survey",
  },
  {
    id: "0-3",
    title: "Arquetipo Asignado",
    description: "Resultado: NAVIGATOR o ARCHITECT basado en tus respuestas.",
    type: "standard",
    pathId: "archetype",
    phase: 0,
    x: 0, y: -50 - PHASE0_VSPACING * 3,
    xp: 100,
    unlocks: ["boss-0"],
    requires: ["0-2"],
    dimensionDeltas: [],
    activityType: "result",
  },
  {
    id: "boss-0",
    title: "La Primera Señal",
    description: "Reflexión escrita mínimo 150 palabras sobre tu situación actual y arquetipo.",
    type: "boss",
    pathId: "archetype",
    phase: 0,
    x: 0, y: -50 - PHASE0_VSPACING * 4,
    xp: 500,
    unlocks: ["hub-1"],
    requires: ["0-3"],
    dimensionDeltas: [
      { dimension: "dim_self_knowledge", delta: 10 },
      { dimension: "dim_execution_capital", delta: 15 },
    ],
    bossPrompt: "En 2 oraciones: tu situación actual y tu arquetipo.",
    sideQuestId: "sq-0",
    sideQuestTitle: "Carta a mi yo de hace un año",
    sideQuestXp: 200,
  },
];

// Helper to create path nodes for Phase 1
function createP1Nodes(
  pathId: PathId,
  prefix: string,
  angle: number, // degrees from center
  titles: string[],
  descriptions: string[],
  dimensionSets: DimensionDelta[][],
  bossTitle: string,
  bossDeltas: DimensionDelta[],
  bossPrompt: string,
  sideQuestTitle: string,
): TreeNode[] {
  const rad = (angle * Math.PI) / 180;
  const spacing = P1_RADIAL_SPACING;
  const nodes: TreeNode[] = [];
  // Perpendicular unit vector for organic zigzag offsets
  const perpX = Math.cos(rad + Math.PI / 2);
  const perpY = -Math.sin(rad + Math.PI / 2);
  // Organic offset pattern per node index (PoE-style serpentine, mirrored across arm)
  const ZIG = [0, 28, -22, 30, -18];
  const ZIG_BOSS = 0;

  for (let i = 0; i < 5; i++) {
    const dist = (i + 1) * spacing;
    const offset = ZIG[i] ?? 0;
    nodes.push({
      id: `${prefix}-${i + 1}`,
      title: titles[i],
      description: descriptions[i],
      type: i === 0 ? "keystone" : "standard",
      pathId,
      phase: 1,
      x: Math.round(Math.cos(rad) * dist + perpX * offset),
      y: Math.round(-Math.sin(rad) * dist + perpY * offset),
      xp: 100,
      unlocks: i < 4 ? [`${prefix}-${i + 2}`] : [`boss-${prefix}`],
      requires: i === 0 ? ["hub-1"] : [`${prefix}-${i}`],
      dimensionDeltas: dimensionSets[i],
      activityType: "exercise",
    });
  }

  // Boss — back on the radial axis to anchor the arm
  const bossDist = P1_BOSS_STEPS * spacing;
  nodes.push({
    id: `boss-${prefix}`,
    title: bossTitle,
    description: bossPrompt,
    type: "boss",
    pathId,
    phase: 1,
    x: Math.round(Math.cos(rad) * bossDist + perpX * ZIG_BOSS),
    y: Math.round(-Math.sin(rad) * bossDist + perpY * ZIG_BOSS),
    xp: 500,
    unlocks: [],
    requires: [`${prefix}-5`],
    dimensionDeltas: bossDeltas,
    bossPrompt,
    sideQuestId: `sq-${prefix}`,
    sideQuestTitle,
    sideQuestXp: 200,
  });

  return nodes;
}

const PHASE1_HUB: TreeNode = {
  id: "hub-1",
  title: "FASE 1",
  description: "The Foundation — Construye los pilares de tu carrera.",
  type: "phase_hub",
  pathId: "identity",
  phase: 1,
  x: 0, y: 0,
  xp: 0,
  unlocks: ["1i-1", "1v-1", "1g-1", "1o-1"],
  requires: ["boss-0"],
  dimensionDeltas: [],
};

const IDENTITY_NODES = createP1Nodes(
  "identity", "1i", 135,
  ["Mapeo de Motivaciones", "Patrones de Fortalezas", "Mapeo de Habilidades", "Estilo de Trabajo", "Exploración de Industrias"],
  [
    "Ejercicio de mapeo de motivaciones interactivo.",
    "Reflexión estructurada con evidencia de fortalezas.",
    "Plantilla 3 columnas Hard/Soft/Transferable.",
    "Assessment de 12 ítems sobre tu estilo de trabajo.",
    "Investigación de 3 industrias con plantilla.",
  ],
  [
    [{ dimension: "dim_self_knowledge", delta: 6 }],
    [{ dimension: "dim_self_knowledge", delta: 6 }],
    [{ dimension: "dim_self_knowledge", delta: 6 }, { dimension: "dim_technical_capital", delta: 5 }],
    [{ dimension: "dim_self_knowledge", delta: 6 }],
    [{ dimension: "dim_market_readiness", delta: 4 }, { dimension: "dim_self_knowledge", delta: 6 }],
  ],
  "La Estrella del Norte",
  [{ dimension: "dim_self_knowledge", delta: 25 }, { dimension: "dim_execution_capital", delta: 15 }],
  "Tesis de Carrera en una oración: rol + industria + diferencial.",
  "La Prueba del Espejo",
);

const VANGUARD_NODES = createP1Nodes(
  "vanguard", "1v", 45,
  ["Alfabetización del Trabajo Global", "La Bóveda", "Coordinación de Zonas Horarias", "Maestría Remota", "Alfabetización Startup"],
  [
    "Contenido + checklist de 10 ítems sobre trabajo global.",
    "Setup de método de cobro internacional.",
    "Ejercicio práctico de coordinación de zonas horarias.",
    "Crea 3 plantillas de trabajo remoto.",
    "Análisis de 2 empresas reales tipo startup.",
  ],
  [
    [{ dimension: "dim_global_fluency", delta: 5 }],
    [{ dimension: "dim_global_fluency", delta: 5 }, { dimension: "dim_technical_capital", delta: 5 }],
    [{ dimension: "dim_global_fluency", delta: 5 }],
    [{ dimension: "dim_global_fluency", delta: 5 }, { dimension: "dim_technical_capital", delta: 5 }],
    [{ dimension: "dim_global_fluency", delta: 5 }, { dimension: "dim_market_readiness", delta: 3 }],
  ],
  "La Infraestructura Invisible",
  [{ dimension: "dim_global_fluency", delta: 25 }, { dimension: "dim_technical_capital", delta: 10 }],
  "Auditoría de 10 puntos de tu infraestructura remota.",
  "La Prueba de los $100",
);

const GHOST_NODES = createP1Nodes(
  "ghost", "1g", 225,
  ["Narrativa Personal", "Enmarcado de Impacto", "El Algoritmo (LinkedIn SEO)", "CV Optimizado para ATS", "Pensamiento de Portafolio"],
  [
    "Escritura de 150 palabras sobre tu narrativa personal.",
    "Reescritura de 5 bullets de CV con impacto.",
    "Auditoría de perfil LinkedIn contra checklist.",
    "Sube documento + validación ATS.",
    "Crea y publica 1 pieza de portfolio.",
  ],
  [
    [{ dimension: "dim_market_readiness", delta: 4 }],
    [{ dimension: "dim_market_readiness", delta: 4 }],
    [{ dimension: "dim_market_readiness", delta: 4 }],
    [{ dimension: "dim_market_readiness", delta: 4 }],
    [{ dimension: "dim_market_readiness", delta: 4 }, { dimension: "dim_ownership", delta: 10 }],
  ],
  "El Perfil Irresistible",
  [{ dimension: "dim_market_readiness", delta: 25 }, { dimension: "dim_execution_capital", delta: 15 }],
  "Vistas de LinkedIn +30% en 2 semanas o aprobación de experto.",
  "La Prueba del DM en Frío",
);

const ORACLE_NODES = createP1Nodes(
  "oracle", "1o", 315,
  ["Inteligencia de Mercado", "Radar de Oportunidades", "Estrategia de Entrevistas", "Dinámica de Reclutadores", "Negociación Salarial"],
  [
    "Plantilla de 3 ecosistemas + salarios.",
    "Configura 5 señales de mercado.",
    "Banco STAR de 15 preguntas.",
    "Framework aplicado a 3 mensajes.",
    "Simulación de 5 escenarios de negociación.",
  ],
  [
    [{ dimension: "dim_market_readiness", delta: 3 }],
    [{ dimension: "dim_market_readiness", delta: 3 }],
    [{ dimension: "dim_execution_capital", delta: 5 }],
    [{ dimension: "dim_market_readiness", delta: 3 }],
    [{ dimension: "dim_execution_capital", delta: 5 }],
  ],
  "La Oferta Firmada",
  [{ dimension: "dim_market_readiness", delta: 20 }, { dimension: "dim_execution_capital", delta: 20 }],
  "Simulación completa del proceso de oferta.",
  "La Aplicación Real",
);

// ─── PHASE 2 NODES ───
function createP2Nodes(
  pathId: PathId,
  prefix: string,
  classReq: ClassChoice,
  baseX: number,
  angle: number, // degrees from hub-2 (full radial, 0° = right, 90° = up)
  titles: string[],
  bossTitle: string,
  bossPrompt: string,
  sideQuestTitle: string,
  dimensionSets: DimensionDelta[][],
  bossDeltas: DimensionDelta[],
): TreeNode[] {
  const nodes: TreeNode[] = [];
  const spacing = P2_RADIAL_SPACING;
  const rad = (angle * Math.PI) / 180;
  const perpX = Math.cos(rad + Math.PI / 2);
  const perpY = -Math.sin(rad + Math.PI / 2);
  const ZIG = [0, 26, -20, 28];

  for (let i = 0; i < 4; i++) {
    const dist = (i + 1) * spacing;
    const offset = ZIG[i] ?? 0;
    nodes.push({
      id: `${prefix}-${i + 1}`,
      title: titles[i],
      description: `Módulo ${i + 1} del path ${pathId}.`,
      type: i === 0 ? "keystone" : "standard",
      pathId,
      phase: 2,
      x: baseX + Math.round(Math.cos(rad) * dist + perpX * offset),
      y: P2_BASE_Y + Math.round(-Math.sin(rad) * dist + perpY * offset),
      xp: 100,
      unlocks: i < 3 ? [`${prefix}-${i + 2}`] : [`boss-${prefix}`],
      requires: i === 0 ? ["hub-2"] : [`${prefix}-${i}`],
      dimensionDeltas: dimensionSets[i],
      activityType: "exercise",
    });
  }

  const bossDist = P2_BOSS_STEPS * spacing;
  nodes.push({
    id: `boss-${prefix}`,
    title: bossTitle,
    description: bossPrompt,
    type: "boss",
    pathId,
    phase: 2,
    x: baseX + Math.round(Math.cos(rad) * bossDist),
    y: P2_BASE_Y + Math.round(-Math.sin(rad) * bossDist),
    xp: 500,
    unlocks: [],
    requires: [`${prefix}-4`],
    dimensionDeltas: bossDeltas,
    bossPrompt,
    sideQuestId: `sq-${prefix}`,
    sideQuestTitle,
    sideQuestXp: 200,
  });

  return nodes;
}

const PHASE2_HUB: TreeNode = {
  id: "hub-2",
  title: "FASE 2",
  description: "Class Selection — Elige tu especialización.",
  type: "phase_hub",
  pathId: "nav_productivity",
  phase: 2,
  x: 0, y: P2_BASE_Y - 150,
  xp: 0,
  unlocks: [],
  requires: ["boss-1i", "boss-1v", "boss-1g", "boss-1o"],
  dimensionDeltas: [],
};

// Phase 2 — symmetric radial fan from hub-2
// Navigator paths on the left (angles 110°-170°), Architect paths on the right (10°-70°)
// Mirror pairs keep visual balance.
const NAV_PROD = createP2Nodes("nav_productivity", "n1", "navigator", 0, 170,
  ["Arquitectura de Bloques de Tiempo", "Marcos de Prioridad", "Protocolo de Trabajo Profundo", "Medición de Resultados"],
  "El Calendario Indestructible", "Diseña un sistema calendario a prueba de interrupciones.", "Rediseño con mentor",
  [
    [{ dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_specialization_depth", delta: 5 }],
  ],
  [{ dimension: "dim_execution_capital", delta: 15 }, { dimension: "dim_specialization_depth", delta: 20 }],
);
const NAV_COMM = createP2Nodes("nav_communication", "n2", "navigator", 0, 150,
  ["Escritura para la Claridad", "Arquitectura de Reportes de Estado", "Marco de Preguntas Inteligentes", "Protocolo de Comunicación Asíncrona"],
  "El Memo Que Movió Montañas", "Escribe un memo que genere acción.", "Reescritura con feedback",
  [
    [{ dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_specialization_depth", delta: 5 }],
  ],
  [{ dimension: "dim_market_readiness", delta: 10 }, { dimension: "dim_specialization_depth", delta: 20 }],
);
const NAV_COLLAB = createP2Nodes("nav_collaboration", "n3", "navigator", 0, 130,
  ["Maestría en Slack", "Sistemas en Notion", "Flujo de Trabajo en Jira", "Estándares de Documentación Asíncrona"],
  "El Espacio Sin Fricción", "Crea un espacio de trabajo sin fricción.", "Auditoría por pares",
  [
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
  ],
  [{ dimension: "dim_technical_capital", delta: 15 }, { dimension: "dim_specialization_depth", delta: 20 }],
);
const NAV_SAGE = createP2Nodes("nav_sage", "n4", "navigator", 0, 110,
  ["Mapeo del Estrés", "Protocolos de Recuperación", "Diseño del Estado de Flow", "Gestión de la Incertidumbre"],
  "El Núcleo Inquebrantable", "Demuestra tu protocolo de resiliencia.", "Diario de mindset 7 días",
  [
    [{ dimension: "dim_self_knowledge", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_self_knowledge", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_self_knowledge", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_self_knowledge", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
  ],
  [{ dimension: "dim_self_knowledge", delta: 15 }, { dimension: "dim_specialization_depth", delta: 20 }],
);

// Architect paths — mirror of Navigator
const ARCH_HUNTER = createP2Nodes("arch_hunter", "a1", "architect", 0, 70,
  ["Lectura On-Chain Básica", "Análisis de Wallets y Protocolos", "Evaluación de Liquidez y Riesgo", "Seguridad Operacional en Web3"],
  "La Señal On-Chain", "Identifica una señal on-chain real.", "Análisis de caso provisto",
  [
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
  ],
  [{ dimension: "dim_technical_capital", delta: 20 }, { dimension: "dim_specialization_depth", delta: 20 }],
);
const ARCH_SYNTH = createP2Nodes("arch_synthesizer", "a2", "architect", 0, 50,
  ["Prompting Avanzado", "Automatización No-Code", "Selección de Stack de Herramientas IA", "Automatización vs Decisión Humana"],
  "El Flujo Automatizado", "Crea un flujo de trabajo automatizado funcional.", "Documentación de proceso manual",
  [
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
  ],
  [{ dimension: "dim_technical_capital", delta: 20 }, { dimension: "dim_specialization_depth", delta: 20 }],
);
const ARCH_PROTO = createP2Nodes("arch_protocol", "a3", "architect", 0, 30,
  ["Fundamentos de Pensamiento Sistémico", "Vibe Coding y Prototipado Rápido", "Fundamentos Técnicos de QA", "Fundamentos de Arquitectura Cloud"],
  "El Sistema Autónomo", "Diseña un sistema autosuficiente.", "Documentación con plantilla",
  [
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_technical_capital", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
  ],
  [{ dimension: "dim_technical_capital", delta: 20 }, { dimension: "dim_specialization_depth", delta: 20 }],
);
const ARCH_STRAT = createP2Nodes("arch_strategy", "a4", "architect", 0, 10,
  ["Mapeo del Stack de Habilidades", "Combinaciones de Apalancamiento", "Posicionamiento de Mercado en Tech", "Diseño de Carrera Compuesta"],
  "La Ventaja Compuesta", "Demuestra tu estrategia de capital de carrera.", "Investigación de 3 roles target",
  [
    [{ dimension: "dim_market_readiness", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_market_readiness", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_market_readiness", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
    [{ dimension: "dim_market_readiness", delta: 5 }, { dimension: "dim_specialization_depth", delta: 5 }],
  ],
  [{ dimension: "dim_market_readiness", delta: 15 }, { dimension: "dim_specialization_depth", delta: 20 }],
);


// Phase 3 hub
const PHASE3_HUB: TreeNode = {
  id: "hub-3",
  title: "FASE 3",
  description: "Guild System — Colaboración y mentoría.",
  type: "phase_hub",
  pathId: "guild",
  phase: 3,
  x: 0, y: P2_BASE_Y + 1100,
  xp: 0,
  unlocks: [],
  requires: [],
  dimensionDeltas: [],
};

// ─── ALL NODES ───
export const ALL_NODES: TreeNode[] = [
  SAGE_PASSIVE_NODE,
  ...PHASE0_NODES,
  PHASE1_HUB,
  ...IDENTITY_NODES,
  ...VANGUARD_NODES,
  ...GHOST_NODES,
  ...ORACLE_NODES,
  PHASE2_HUB,
  ...NAV_PROD, ...NAV_COMM, ...NAV_COLLAB, ...NAV_SAGE,
  ...ARCH_HUNTER, ...ARCH_SYNTH, ...ARCH_PROTO, ...ARCH_STRAT,
  PHASE3_HUB,
];

export const NODE_MAP: Record<string, TreeNode> = Object.fromEntries(
  ALL_NODES.map((n) => [n.id, n])
);

// ─── PATHS ───
export const ALL_PATHS: TreePath[] = [
  { id: "archetype", name: "Quiz de Arquetipo", color: "#C8A96E", phase: 0, nodeIds: ["0-1", "0-2", "0-3"], bossId: "boss-0" },
  { id: "identity", name: "Identidad", color: "#E91E63", phase: 1, nodeIds: ["1i-1","1i-2","1i-3","1i-4","1i-5"], bossId: "boss-1i" },
  { id: "vanguard", name: "Vanguardia", color: "#00BCD4", phase: 1, nodeIds: ["1v-1","1v-2","1v-3","1v-4","1v-5"], bossId: "boss-1v" },
  { id: "ghost", name: "Fantasma", color: "#9C27B0", phase: 1, nodeIds: ["1g-1","1g-2","1g-3","1g-4","1g-5"], bossId: "boss-1g" },
  { id: "oracle", name: "Oráculo", color: "#FF9800", phase: 1, nodeIds: ["1o-1","1o-2","1o-3","1o-4","1o-5"], bossId: "boss-1o" },
  { id: "nav_productivity", name: "Productividad", color: "#26C6DA", phase: 2, classReq: "navigator", nodeIds: ["n1-1","n1-2","n1-3","n1-4"], bossId: "boss-n1" },
  { id: "nav_communication", name: "Comunicación", color: "#26C6DA", phase: 2, classReq: "navigator", nodeIds: ["n2-1","n2-2","n2-3","n2-4"], bossId: "boss-n2" },
  { id: "nav_collaboration", name: "Colaboración", color: "#26C6DA", phase: 2, classReq: "navigator", nodeIds: ["n3-1","n3-2","n3-3","n3-4"], bossId: "boss-n3" },
  { id: "nav_sage", name: "Sabio Activo", color: "#26C6DA", phase: 2, classReq: "navigator", nodeIds: ["n4-1","n4-2","n4-3","n4-4"], bossId: "boss-n4" },
  { id: "arch_hunter", name: "Cazador", color: "#66BB6A", phase: 2, classReq: "architect", nodeIds: ["a1-1","a1-2","a1-3","a1-4"], bossId: "boss-a1" },
  { id: "arch_synthesizer", name: "Sintetizador", color: "#66BB6A", phase: 2, classReq: "architect", nodeIds: ["a2-1","a2-2","a2-3","a2-4"], bossId: "boss-a2" },
  { id: "arch_protocol", name: "Protocolo", color: "#66BB6A", phase: 2, classReq: "architect", nodeIds: ["a3-1","a3-2","a3-3","a3-4"], bossId: "boss-a3" },
  { id: "arch_strategy", name: "Estrategia", color: "#66BB6A", phase: 2, classReq: "architect", nodeIds: ["a4-1","a4-2","a4-3","a4-4"], bossId: "boss-a4" },
];

export const PATH_MAP: Record<PathId, TreePath> = Object.fromEntries(
  ALL_PATHS.map((p) => [p.id, p])
) as Record<PathId, TreePath>;

// ─── PHASES ───
export const PHASES: PhaseData[] = [
  { phase: 0, name: "El Despertar", color: "#C8A96E", hubId: "hub-0", pathIds: ["archetype"], unlockCondition: "automatic" },
  { phase: 1, name: "Los Cimientos", color: "#4FC3F7", hubId: "hub-1", pathIds: ["identity", "vanguard", "ghost", "oracle"], unlockCondition: "boss-0 completed" },
  { phase: 2, name: "Selección de Clase", color: "#69F0AE", hubId: "hub-2", pathIds: ["nav_productivity","nav_communication","nav_collaboration","nav_sage","arch_hunter","arch_synthesizer","arch_protocol","arch_strategy"], unlockCondition: "4 phase-1 bosses completed" },
  { phase: 3, name: "Sistema de Gremios", color: "#FF6B6B", hubId: "hub-3", pathIds: ["guild"], unlockCondition: "3+ phase-2 paths completed" },
];

// ─── SYNERGY BONUS ───
export const SYNERGY_BONUSES = [
  {
    id: "synergy-ghost-oracle",
    name: "The Invisible Hand",
    triggerBosses: ["boss-1g", "boss-1o"],
    xp: 1000,
    deltas: [{ dimension: "dim_market_readiness", delta: 10 }],
    message: "Has desbloqueado 'The Invisible Hand'",
  },
];

// ─── DIMENSION META ───
export interface DimensionMeta {
  key: string;
  label: string;
  layer: "performance" | "behavioral";
  description: string;
  improveTip: string;
  defaultValue: number;
  floor: number;
}

export const DIMENSION_META: DimensionMeta[] = [
  { key: "dim_market_readiness", label: "Visibilidad de Mercado", layer: "performance", description: "Qué tan visible y competitivo eres en el mercado laboral.", improveTip: "Completa los paths de Ghost y Oracle.", defaultValue: 0, floor: 0 },
  { key: "dim_global_fluency", label: "Fluidez Global", layer: "performance", description: "Tu capacidad de trabajar en equipos internacionales.", improveTip: "Completa el path de Vanguard.", defaultValue: 0, floor: 0 },
  { key: "dim_self_knowledge", label: "Autoconocimiento", layer: "performance", description: "Nivel de claridad sobre tus fortalezas y dirección.", improveTip: "Completa el path de Identity.", defaultValue: 0, floor: 0 },
  { key: "dim_execution_capital", label: "Capital de Ejecución", layer: "performance", description: "Tu capacidad de ejecutar y entregar resultados.", improveTip: "Completa BOSS y Side Quests.", defaultValue: 0, floor: 0 },
  { key: "dim_specialization_depth", label: "Profundidad de Especialización", layer: "performance", description: "Nivel de profundidad en tu especialización elegida.", improveTip: "Se desbloquea al completar los 4 BOSS de la Fase 1.", defaultValue: 0, floor: 0 },
  { key: "dim_technical_capital", label: "Capital Técnico", layer: "performance", description: "Dominio de herramientas y fundamentos técnicos.", improveTip: "Completa el quiz de Technical Capital.", defaultValue: 30, floor: 0 },
  { key: "dim_consistency", label: "Constancia", layer: "behavioral", description: "Frecuencia y regularidad de tu actividad en la plataforma.", improveTip: "Mantén un streak de 7+ días.", defaultValue: 50, floor: 10 },
  { key: "dim_resilience", label: "Resiliencia", layer: "behavioral", description: "Tu capacidad de recuperarte de fallos y reintentar.", improveTip: "Completa Side Quests después de fallar un BOSS.", defaultValue: 50, floor: 10 },
  { key: "dim_ownership", label: "Protagonismo", layer: "behavioral", description: "Nivel de proactividad y entregas voluntarias.", improveTip: "Envía entregables y participa en Guild.", defaultValue: 50, floor: 20 },
];

export const DIMENSION_MAP: Record<string, DimensionMeta> = Object.fromEntries(
  DIMENSION_META.map((d) => [d.key, d])
);
