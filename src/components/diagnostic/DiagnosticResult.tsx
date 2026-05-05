import React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CLASS_META, type DiagnosticResult as DiagResult } from "./diagnosticData";
import DiagnosticDemoRadar from "./DiagnosticDemoRadar";
import SkillTreePreview from "./SkillTreePreview";

interface Props {
  result: DiagResult;
  onRetake: () => void;
}

// Color del polígono demo según clase (override visual)
const DEMO_COLOR: Record<string, string> = {
  NAVIGATOR: "#26C6DA",
  ARCHITECT: "#66BB6A",
};

const DiagnosticResult: React.FC<Props> = ({ result, onRetake }) => {
  const meta = CLASS_META[result.class];
  const demoColor = DEMO_COLOR[result.class] ?? meta.color;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* 1. Identidad de la clase */}
      <Card className="p-8 shadow-medium border-0 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: `radial-gradient(circle at 50% 0%, ${meta.color}, transparent 70%)` }}
        />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-xs uppercase tracking-wider text-muted-foreground mb-4">
            <Sparkles size={12} />
            Tu clase de partida
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-2" style={{ color: meta.color }}>
            {meta.label}
          </h1>
          <p className="text-lg text-muted-foreground italic mb-1">{meta.tagline}</p>
          <p className="text-sm text-muted-foreground">
            Afinidad: <span className="font-semibold text-foreground">{result.affinity}%</span>
          </p>
        </div>
      </Card>

      {/* 2. Descripción + 3. Barras */}
      <Card className="p-6 shadow-medium border-0">
        <h2 className="text-lg font-semibold mb-3 text-foreground">¿Qué significa esto?</h2>
        <p className="text-muted-foreground leading-relaxed">{meta.description}</p>
        <div className="grid grid-cols-2 gap-4 mt-5 pt-5 border-t border-border">
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Navigator</div>
            <div className="text-2xl font-bold text-foreground">{result.navigator_score}%</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Architect</div>
            <div className="text-2xl font-bold text-foreground">{result.architect_score}%</div>
          </div>
        </div>
      </Card>

      {/* 4. Radar demo con overlay blur */}
      <Card className="p-6 shadow-medium border-0">
        <h2 className="text-lg font-semibold text-center mb-1 text-foreground">
          Así se ve tu perfil Career OS
        </h2>
        <p className="text-sm text-muted-foreground text-center mb-4">
          Cada path que completes hace crecer estas dimensiones en tiempo real.
        </p>
        <DiagnosticDemoRadar color={demoColor} />
      </Card>

      {/* 5. CTA + garantías */}
      <Card className="p-6 shadow-medium border-0 bg-gradient-to-br from-primary/5 to-transparent">
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold text-foreground">¿List@ para activar tu árbol?</h3>
            <p className="text-sm text-muted-foreground">
              Crea tu cuenta y guardamos tu punto de partida para siempre.
            </p>
          </div>
          <Link to="/signup">
            <Button size="lg" className="flex items-center gap-2">
              Crear cuenta y empezar
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>

        <div
          className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-5 text-muted-foreground"
          style={{ fontSize: 10 }}
        >
          <span>✓ Gratis para comenzar</span>
          <span>✓ Sin tarjeta de crédito</span>
          <span>✓ Tu progreso se guarda para siempre</span>
        </div>
      </Card>

      {/* 6. Preview del árbol */}
      <Card className="p-6 shadow-medium border-0">
        <h2 className="text-lg font-semibold text-center mb-1 text-foreground">
          Tu árbol de habilidades te espera
        </h2>
        <p className="text-sm text-muted-foreground text-center mb-4">
          Cada nodo es una habilidad real que el mercado internacional valora. Tú decides el ritmo.
        </p>
        <SkillTreePreview />
      </Card>

      {/* 7. Volver a hacer el diagnóstico */}
      <div className="text-center">
        <button
          type="button"
          onClick={onRetake}
          className="text-xs text-muted-foreground hover:text-foreground underline"
        >
          Volver a hacer el diagnóstico
        </button>
      </div>
    </div>
  );
};

export default DiagnosticResult;
