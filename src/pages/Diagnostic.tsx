import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import DiagnosticQuiz from "@/components/diagnostic/DiagnosticQuiz";
import DiagnosticResult from "@/components/diagnostic/DiagnosticResult";
import type { DiagnosticResult as DiagResult } from "@/components/diagnostic/diagnosticData";

const Diagnostic = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState<DiagResult | null>(null);

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  // Si ya hay un diagnóstico previo en localStorage, mostrarlo directamente
  useEffect(() => {
    try {
      const stored = localStorage.getItem("diagnostic_result");
      if (stored) {
        const parsed = JSON.parse(stored) as DiagResult;
        if (parsed?.dimension_baselines) {
          setResult(parsed);
        }
      }
    } catch {
      /* ignore */
    }
  }, []);

  const handleRetake = () => {
    localStorage.removeItem("diagnostic_result");
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-12">
        {!result && (
          <>
            <div className="max-w-2xl mx-auto mb-4">
              <Button variant="ghost" size="sm" onClick={handleBack} className="flex items-center gap-1">
                <ArrowLeft size={16} />
                Volver
              </Button>
            </div>
            <div className="text-center mb-10">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
                Diagnóstico inicial
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                9 preguntas rápidas para descubrir tu clase de partida y dibujar tu primer perfil
                de carrera. Toma menos de 3 minutos.
              </p>
            </div>
          </>
        )}

        {result ? (
          <DiagnosticResult result={result} onRetake={handleRetake} />
        ) : (
          <DiagnosticQuiz onComplete={setResult} />
        )}
      </div>
    </div>
  );
};

export default Diagnostic;
