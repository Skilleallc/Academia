import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { DIAGNOSTIC_QUESTIONS, type Answer, type DiagnosticResult } from "./diagnosticData";
import { calculateDimensionBaselines, calculateClassScores } from "./calculateBaselines";

interface Props {
  onComplete: (result: DiagnosticResult) => void;
}

const DiagnosticQuiz: React.FC<Props> = ({ onComplete }) => {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Array<Answer | null>>(
    Array(DIAGNOSTIC_QUESTIONS.length).fill(null)
  );
  const [showExitModal, setShowExitModal] = useState(false);

  const total = DIAGNOSTIC_QUESTIONS.length;
  const progress = ((currentIdx + (answers[currentIdx] ? 1 : 0)) / total) * 100;
  const q = DIAGNOSTIC_QUESTIONS[currentIdx];
  const selected = answers[currentIdx];
  const isLast = currentIdx === total - 1;
  const hasAnswered = answers.some((a) => a !== null);

  const handleSelect = (value: Answer) => {
    const next = [...answers];
    next[currentIdx] = value;
    setAnswers(next);
  };

  const handleNext = () => {
    if (!selected) return;
    if (isLast) {
      const finalAnswers = answers as Answer[];
      const baselines = calculateDimensionBaselines(finalAnswers);
      const scores = calculateClassScores(finalAnswers);
      const result: DiagnosticResult = {
        class: scores.klass,
        affinity: scores.affinity,
        navigator_score: scores.navigator,
        architect_score: scores.architect,
        completed_at: new Date().toISOString(),
        dimension_baselines: baselines,
      };
      try {
        localStorage.setItem("diagnostic_result", JSON.stringify(result));
      } catch (e) {
        console.warn("No se pudo guardar el diagnóstico en localStorage", e);
      }
      onComplete(result);
      return;
    }
    setCurrentIdx((i) => i + 1);
  };

  const handleBack = () => {
    if (currentIdx === 0) return;
    setCurrentIdx((i) => i - 1);
  };

  const exitNow = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const handleClose = () => {
    if (!hasAnswered) {
      exitNow();
    } else {
      setShowExitModal(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto relative">
      {/* Botón de cerrar */}
      <button
        type="button"
        onClick={handleClose}
        title="Volver al inicio"
        aria-label="Volver al inicio"
        className="absolute -top-2 right-0 sm:top-4 sm:right-4 z-10 flex items-center justify-center rounded-full transition-all duration-150 hover:scale-105"
        style={{
          width: 36,
          height: 36,
          minWidth: 44,
          minHeight: 44,
          background: "var(--border-light)",
          border: "1px solid rgba(255,255,255,0.15)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.15)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = "var(--border-light)";
        }}
      >
        <X size={16} className="text-foreground" />
      </button>

      {/* Header de progreso */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2 text-sm text-muted-foreground">
          <span>
            Pregunta {currentIdx + 1} de {total}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="p-6 sm:p-8 shadow-medium border-0">
        <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-6 leading-snug">
          {q.question}
        </h2>

        <div className="space-y-3">
          {(["A", "B"] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(opt)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selected === opt
                  ? "border-primary bg-primary/5 shadow-soft"
                  : "border-border hover:border-primary/40 hover:bg-muted/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-semibold text-sm ${
                    selected === opt
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {opt}
                </span>
                <span className="text-foreground pt-0.5">
                  {opt === "A" ? q.optionA : q.optionB}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center mt-8">
          <Button variant="ghost" onClick={handleBack} disabled={currentIdx === 0} className="flex items-center gap-1">
            <ArrowLeft size={16} />
            Anterior
          </Button>
          <Button onClick={handleNext} disabled={!selected} className="flex items-center gap-1">
            {isLast ? "Ver mi resultado" : "Siguiente"}
            <ArrowRight size={16} />
          </Button>
        </div>
      </Card>

      {/* Modal de confirmación de salida */}
      {showExitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
          onClick={() => setShowExitModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#0F0F1C",
              border: "1px solid #2A2A45",
              borderRadius: 10,
              padding: 24,
              maxWidth: 320,
              width: "100%",
            }}
          >
            <h3 className="text-foreground" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16 }}>
              ¿Salir del diagnóstico?
            </h3>
            <p className="text-muted-foreground" style={{ fontSize: 13, marginTop: 8 }}>
              Tu progreso no se guardará.
            </p>
            <button
              type="button"
              onClick={() => setShowExitModal(false)}
              className="w-full mt-5 py-2.5 rounded-md transition-opacity hover:opacity-90"
              style={{
                background: "hsl(var(--primary))",
                color: "#000",
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
              }}
            >
              Continuar diagnóstico
            </button>
            <button
              type="button"
              onClick={exitNow}
              className="w-full mt-2 py-2.5 rounded-md bg-transparent text-muted-foreground hover:text-foreground transition-colors"
              style={{ border: "1px solid #2A2A45" }}
            >
              Sí, salir
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiagnosticQuiz;
