import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Save, RotateCcw } from "lucide-react";

// ─── Part A: IT Foundations ───
const IT_QUESTIONS = [
  {
    id: "q1",
    text: "¿Sabes qué es una VPN y para qué se usa en trabajo remoto?",
    options: ["Nunca lo escuché", "Lo he escuchado", "Lo entiendo", "Lo uso"],
  },
  {
    id: "q2",
    text: "¿Usas autenticación de dos factores (2FA) en tus cuentas?",
    options: ["No", "A veces", "En las más importantes", "En todas"],
  },
  {
    id: "q3",
    text: "¿Puedes leer métricas básicas en un dashboard?",
    options: ["No", "Con ayuda", "Solo", "Con facilidad"],
  },
  {
    id: "q4",
    text: "¿Entiendes qué es una API aunque no sepas programarla?",
    options: ["No", "Vagamente", "Sí", "Puedo explicarlo a otros"],
  },
  {
    id: "q5",
    text: "¿Sabes identificar tareas de tu trabajo que podrían automatizarse?",
    options: ["No", "Algunas veces", "Con frecuencia", "Siempre"],
  },
];

// ─── Part B: Tool Stack ───
const TOOL_CATEGORIES: { category: string; tools: string[] }[] = [
  { category: "Gestión", tools: ["Jira", "Notion", "Asana", "Linear", "Trello"] },
  { category: "Comunicación", tools: ["Slack", "Loom", "Zoom", "Google Meet"] },
  { category: "Docs", tools: ["Confluence", "GitBook"] },
  { category: "Datos", tools: ["Google Sheets", "Airtable", "Looker", "Excel"] },
  { category: "Dev-adjacent", tools: ["Git básico", "REST APIs", "Terminal básico"] },
  { category: "AI", tools: ["ChatGPT", "Claude", "Cursor", "Perplexity", "Make/Zapier"] },
];

const PROFICIENCY_LEVELS = [
  { value: 0, label: "Nunca usé" },
  { value: 1, label: "Conozco" },
  { value: 2, label: "Funcional" },
  { value: 3, label: "Avanzado" },
];

interface RoleBenchmark {
  id: string;
  label: string;
  required_tools: string[];
}

const TechnicalCapitalQuiz: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [step, setStep] = useState<"a" | "b" | "done">("a");
  const [itAnswers, setItAnswers] = useState<Record<string, number>>({});
  const [toolScores, setToolScores] = useState<Record<string, number>>({});
  const [targetRole, setTargetRole] = useState<string>("");
  const [roles, setRoles] = useState<RoleBenchmark[]>([]);
  const [saving, setSaving] = useState(false);
  const [alreadyCompleted, setAlreadyCompleted] = useState(false);

  useEffect(() => {
    loadRoles();
    loadExistingData();
  }, [user]);

  const loadRoles = async () => {
    const { data } = await supabase.from("role_market_benchmarks").select("id, label, required_tools");
    if (data) {
      setRoles(data.map((r) => ({
        ...r,
        required_tools: Array.isArray(r.required_tools) ? r.required_tools as string[] : JSON.parse(r.required_tools as string),
      })));
    }
  };

  const loadExistingData = async () => {
    if (!user) return;
    const { data: profile } = await supabase
      .from("profiles")
      .select("tc_quiz_completed, tool_proficiency, target_role_id")
      .eq("id", user.id)
      .single();
    if (profile?.tc_quiz_completed) {
      setAlreadyCompleted(true);
      if (profile.tool_proficiency && typeof profile.tool_proficiency === "object") {
        setToolScores(profile.tool_proficiency as Record<string, number>);
      }
      if (profile.target_role_id) setTargetRole(profile.target_role_id);
    }
  };

  // ─── Scoring ───
  const calcITFoundations = (): number => {
    const sum = Object.values(itAnswers).reduce((a, b) => a + b, 0);
    return Math.round((sum / 15) * 100);
  };

  const allTools = TOOL_CATEGORIES.flatMap((c) => c.tools);

  const calcToolStack = (): number => {
    const sum = allTools.reduce((acc, t) => acc + (toolScores[t] ?? 0), 0);
    return Math.round((sum / (allTools.length * 3)) * 100);
  };

  const calcStackRelevance = (): number => {
    const role = roles.find((r) => r.id === targetRole);
    if (!role) return 50;
    const covered = role.required_tools.filter((t) => (toolScores[t] ?? 0) >= 2).length;
    return Math.round((covered / role.required_tools.length) * 100);
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);

    const itScore = calcITFoundations();
    const tsScore = calcToolStack();
    const srScore = calcStackRelevance();
    const tcScore = Math.round(itScore * 0.3 + tsScore * 0.4 + srScore * 0.3);

    try {
      await supabase.from("profiles").update({
        dim_tc_it_foundations: itScore,
        dim_tc_tool_stack: tsScore,
        dim_tc_stack_relevance: srScore,
        dim_technical_capital: tcScore,
        tc_quiz_completed: true,
        tc_quiz_completed_at: new Date().toISOString(),
        target_role_id: targetRole || null,
        tool_proficiency: toolScores,
        dimensions_updated_at: new Date().toISOString(),
      }).eq("id", user.id);

      setAlreadyCompleted(true);
      setStep("done");
      toast({ title: "Quiz guardado", description: `Capital Técnico: ${tcScore}/100` });
    } catch {
      toast({ title: "Error", description: "No se pudo guardar.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleRetake = () => {
    setItAnswers({});
    setToolScores({});
    setTargetRole("");
    setAlreadyCompleted(false);
    setStep("a");
  };

  // ─── Part A UI ───
  if (step === "a") {
    const answered = Object.keys(itAnswers).length;
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Parte A — IT Foundations</h3>
            <p className="text-sm text-muted-foreground">{answered}/5 preguntas respondidas</p>
          </div>
          {alreadyCompleted && (
            <Button variant="ghost" size="sm" onClick={handleRetake}>
              <RotateCcw className="h-4 w-4 mr-2" /> Retomar
            </Button>
          )}
        </div>
        <Progress value={(answered / 5) * 100} className="h-2" />

        {IT_QUESTIONS.map((q) => (
          <Card key={q.id} className="border">
            <CardContent className="pt-4">
              <p className="font-medium mb-3">{q.text}</p>
              <RadioGroup
                value={itAnswers[q.id]?.toString() ?? ""}
                onValueChange={(v) => setItAnswers((prev) => ({ ...prev, [q.id]: parseInt(v) }))}
              >
                {q.options.map((opt, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <RadioGroupItem value={i.toString()} id={`${q.id}-${i}`} />
                    <Label htmlFor={`${q.id}-${i}`} className="cursor-pointer">{opt}</Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>
        ))}

        <Button
          onClick={() => setStep("b")}
          disabled={answered < 5}
          className="w-full"
        >
          Continuar a Parte B →
        </Button>
      </div>
    );
  }

  // ─── Part B UI ───
  if (step === "b") {
    const filledTools = Object.keys(toolScores).length;
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold">Parte B — Tool Stack</h3>
          <p className="text-sm text-muted-foreground">
            Evalúa tu nivel con cada herramienta. {filledTools}/{allTools.length} evaluadas.
          </p>
        </div>
        <Progress value={(filledTools / allTools.length) * 100} className="h-2" />

        {TOOL_CATEGORIES.map((cat) => (
          <Card key={cat.category} className="border">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{cat.category}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {cat.tools.map((tool) => (
                <div key={tool} className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium min-w-[140px]">{tool}</span>
                  <div className="flex gap-1">
                    {PROFICIENCY_LEVELS.map((lvl) => (
                      <Button
                        key={lvl.value}
                        variant={(toolScores[tool] ?? -1) === lvl.value ? "default" : "outline"}
                        size="sm"
                        className="text-xs px-2 h-7"
                        onClick={() => setToolScores((prev) => ({ ...prev, [tool]: lvl.value }))}
                      >
                        {lvl.label}
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}

        {/* Target Role */}
        <Card className="border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Rol Objetivo</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={targetRole} onValueChange={setTargetRole}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona tu rol objetivo" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((r) => (
                  <SelectItem key={r.id} value={r.id}>{r.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setStep("a")}>← Parte A</Button>
          <Button onClick={handleSave} disabled={saving} className="flex-1">
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Guardando…" : "Guardar y Calcular"}
          </Button>
        </div>
      </div>
    );
  }

  // ─── Done ───
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <CheckCircle className="h-8 w-8 text-green-500" />
        <div>
          <h3 className="text-lg font-semibold">Quiz Completado</h3>
          <p className="text-sm text-muted-foreground">Tus sub-scores de Capital Técnico han sido calculados.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border text-center">
          <CardContent className="pt-4">
            <p className="text-sm text-muted-foreground">IT Foundations</p>
            <p className="text-2xl font-bold">{calcITFoundations()}</p>
          </CardContent>
        </Card>
        <Card className="border text-center">
          <CardContent className="pt-4">
            <p className="text-sm text-muted-foreground">Tool Stack</p>
            <p className="text-2xl font-bold">{calcToolStack()}</p>
          </CardContent>
        </Card>
        <Card className="border text-center">
          <CardContent className="pt-4">
            <p className="text-sm text-muted-foreground">Stack Relevance</p>
            <p className="text-2xl font-bold">{calcStackRelevance()}</p>
          </CardContent>
        </Card>
      </div>

      {targetRole && (
        <div>
          <Badge variant="secondary">
            Rol objetivo: {roles.find((r) => r.id === targetRole)?.label}
          </Badge>
        </div>
      )}

      <Button variant="outline" onClick={handleRetake}>
        <RotateCcw className="h-4 w-4 mr-2" /> Retomar Quiz
      </Button>
    </div>
  );
};

export default TechnicalCapitalQuiz;
