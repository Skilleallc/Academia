import { ComponentType, useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { Radar, RadarChart, PolarAngleAxis, PolarGrid, ResponsiveContainer } from "recharts";
import {
  Brain,
  Coins,
  Cpu,
  Diamond,
  Globe,
  Heart,
  Layers,
  Lock,
  MessageCircle,
  PlayCircle,
  Skull,
  Target,
  Users,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

// --- TYPES ---
type NodeStatus = "locked" | "available" | "completed";
type NodeKind = "video" | "boss";
type BranchKey = "hunter" | "mindset" | "architect" | "connector";

type SkillNode = {
  id: string;
  title: string;
  videoNumber: number;
  description: string;
  hint: string;
  branch: BranchKey;
  kind: NodeKind;
  icon: ComponentType<{ className?: string }>;
  x: number;
  y: number;
  unlocks?: string[];
  status: NodeStatus;
  videoUrl?: string;
};

type RadarScore = { tech: number; soft: number; strategy: number; execution: number };
type BossResult = RadarScore & { status: "pass" | "fail" };
type LinkPath = { from: string; to: string; branch: BranchKey };

// --- CONSTANTS ---
const CENTER = { x: 460, y: 460 };
const BRANCHES: BranchKey[] = ["hunter", "mindset", "architect", "connector"];
const STORAGE_KEY = "study-catalog-progress-v3";
const RADAR_KEY = "study-catalog-radar-v3";

const BRANCH_STYLES: Record<BranchKey, { glow: string }> = {
  hunter: { glow: "#22d3ee" },
  mindset: { glow: "#a855f7" },
  architect: { glow: "#10b981" },
  connector: { glow: "#f59e0b" },
};

const PATH_COORDS: Record<BranchKey, Array<{ x: number; y: number }>> = {
  hunter: [{ x: 110, y: 460 }, { x: 165, y: 460 }, { x: 220, y: 460 }, { x: 275, y: 460 }, { x: 330, y: 460 }, { x: 385, y: 460 }, { x: 430, y: 460 }],
  mindset: [{ x: 460, y: 110 }, { x: 460, y: 165 }, { x: 460, y: 220 }, { x: 460, y: 275 }, { x: 460, y: 330 }, { x: 460, y: 385 }, { x: 460, y: 430 }],
  architect: [{ x: 810, y: 460 }, { x: 755, y: 460 }, { x: 700, y: 460 }, { x: 645, y: 460 }, { x: 590, y: 460 }, { x: 535, y: 460 }, { x: 490, y: 460 }],
  connector: [{ x: 460, y: 810 }, { x: 460, y: 755 }, { x: 460, y: 700 }, { x: 460, y: 645 }, { x: 460, y: 590 }, { x: 460, y: 535 }, { x: 460, y: 490 }],
};

const NODE_META: Record<BranchKey, Array<{ title: string; hint: string; description: string; icon: any }>> = {
  hunter: [
    { title: "V1 Radar", hint: "Lectura macro inicial.", description: "Inicio Hunter.", icon: Globe },
    { title: "V2 Sesgo", hint: "Dirección y narrativa.", description: "Valida sesgo.", icon: Coins },
    { title: "V3 Setup", hint: "Confirmaciones de entrada.", description: "Filtra setups.", icon: Target },
    { title: "V4 Risk", hint: "Riesgo e invalidación.", description: "Protege capital.", icon: Layers },
    { title: "V5 Ejecución", hint: "Timing y gestión.", description: "Optimiza ejecución.", icon: PlayCircle },
    { title: "V6 Review", hint: "Journaling y métricas.", description: "Iteración y mejora.", icon: Heart },
    { title: "Boss Hunter", hint: "Test integral.", description: "Misión final Hunter.", icon: Skull },
  ],
  mindset: [
    { title: "V1 Foco", hint: "Hábitos de concentración.", description: "Inicio Mindset.", icon: Brain },
    { title: "V2 Atención", hint: "Bloques profundos.", description: "Reduce distracciones.", icon: Heart },
    { title: "V3 Resiliencia", hint: "Responder al error.", description: "Constancia mental.", icon: Layers },
    { title: "V4 Energía", hint: "Gestión cognitiva.", description: "Ritmos eficientes.", icon: PlayCircle },
    { title: "V5 Identidad", hint: "Narrativa interna.", description: "Mentalidad crecimiento.", icon: Target },
    { title: "V6 Decisión", hint: "Bajo presión.", description: "Mejor criterio.", icon: Users },
    { title: "Boss Mindset", hint: "Caso de presión.", description: "Misión final Mindset.", icon: Skull },
  ],
  architect: [
    { title: "V1 Scope", hint: "Problema y valor.", description: "Inicio Architect.", icon: Cpu },
    { title: "V2 Discovery", hint: "Investigación de usuario.", description: "Define hipótesis.", icon: Layers },
    { title: "V3 Diseño", hint: "Modelado por capas.", description: "Solución escalable.", icon: Target },
    { title: "V4 Priorización", hint: "Roadmap impacto.", description: "Ordena valor.", icon: PlayCircle },
    { title: "V5 Entrega", hint: "Iteración rápida.", description: "Calidad incremental.", icon: Coins },
    { title:
