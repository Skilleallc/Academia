import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DIAGNOSTIC_QUESTIONS, type Answer, type DiagnosticResult } from "./diagnosticData";
import { calculateDimensionBaselines, calculateClassScores } from "./calculateBaselines";

interface Props {
  onComplete: (result: DiagnosticResult) => void;
}

const DiagnosticQuiz: React.FC<Props> = ({ onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Array<Answer | null>>(
    Array(DIAGNOSTIC_QUESTIONS.length).fill(null)
  );

  const total = DIAGNOSTIC_QUESTIONS.length;
  const progress = ((currentIdx + (answers[currentIdx] ? 1 : 0)) / total) * 100;
  const q = DIAGNOSTIC_QUESTIONS[currentIdx];
  const selected = answers[currentIdx];
  const isLast = currentIdx === total - 1;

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

  return (
    <div className="max-w-2xl mx-auto">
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
          <button
            type="button"
            onClick={() => handleSelect("A")}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              selected === "A"
                ? "border-primary bg-primary/5 shadow-soft"
                : "border-border hover:border-primary/40 hover:bg-muted/50"
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-semibold text-sm ${
                  selected === "A"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                A
              </span>
              <span className="text-foreground pt-0.5">{q.optionA}</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelect("B")}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              selected === "B"
                ? "border-primary bg-primary/5 shadow-soft"
                : "border-border hover:border-primary/40 hover:bg-muted/50"
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-semibold text-sm ${
                  selected === "B"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                B
              </span>
              <span className="text-foreground pt-0.5">{q.optionB}</span>
            </div>
          </button>
        </div>

        <div className="flex justify-between items-center mt-8">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentIdx === 0}
            className="flex items-center gap-1"
          >
            <ArrowLeft size={16} />
            Anterior
          </Button>
          <Button
            onClick={handleNext}
            disabled={!selected}
            className="flex items-center gap-1"
          >
            {isLast ? "Ver mi resultado" : "Siguiente"}
            <ArrowRight size={16} />
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default DiagnosticQuiz;
