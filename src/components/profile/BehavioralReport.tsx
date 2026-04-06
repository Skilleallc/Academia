import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { DIMENSION_META } from "@/data/careerTreeData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Share2, Lock, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BEHAVIORAL_KEYS = ["dim_consistency", "dim_resilience", "dim_ownership"];

interface ReportData {
  unlocked: boolean;
  scores: Record<string, number>;
  targetRoleLabel: string;
  targetTools: string[];
  toolProficiency: Record<string, number>;
}

const BehavioralReport: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;
    setLoading(true);

    // Check if 4 Phase 1 bosses completed
    const p1Bosses = ["boss-1i", "boss-1v", "boss-1g", "boss-1o"];
    const { data: completed } = await supabase
      .from("user_boss_progress")
      .select("boss_id")
      .eq("user_id", user.id)
      .eq("completed", true)
      .in("boss_id", p1Bosses);

    const unlocked = (completed?.length ?? 0) >= 4;

    // Get profile data
    const { data: profile } = await supabase
      .from("profiles")
      .select("dim_consistency, dim_resilience, dim_ownership, target_role_id, tool_proficiency, behavioral_report_unlocked")
      .eq("id", user.id)
      .single();

    if (!profile) {
      setLoading(false);
      return;
    }

    let targetRoleLabel = "";
    let targetTools: string[] = [];

    if (profile.target_role_id) {
      const { data: role } = await supabase
        .from("role_market_benchmarks")
        .select("label, required_tools")
        .eq("id", profile.target_role_id)
        .single();
      if (role) {
        targetRoleLabel = role.label;
        targetTools = Array.isArray(role.required_tools)
          ? role.required_tools as string[]
          : JSON.parse(role.required_tools as string);
      }
    }

    // Mark as unlocked in profile if newly unlocked
    if (unlocked && !profile.behavioral_report_unlocked) {
      await supabase.from("profiles").update({ behavioral_report_unlocked: true }).eq("id", user.id);
    }

    setData({
      unlocked,
      scores: {
        dim_consistency: profile.dim_consistency,
        dim_resilience: profile.dim_resilience,
        dim_ownership: profile.dim_ownership,
      },
      targetRoleLabel,
      targetTools,
      toolProficiency: (profile.tool_proficiency as Record<string, number>) ?? {},
    });
    setLoading(false);
  };

  const handleShare = () => {
    const text = getReportText();
    navigator.clipboard.writeText(text);
    toast({ title: "Copiado", description: "Reporte copiado al portapapeles." });
  };

  const getReportText = () => {
    if (!data) return "";
    const sorted = BEHAVIORAL_KEYS
      .map((k) => ({ key: k, score: data.scores[k] ?? 0, label: DIMENSION_META.find((d) => d.key === k)?.label ?? k }))
      .sort((a, b) => b.score - a.score);

    let text = `🧠 Reporte Conductual — Skillea\n\n`;
    text += `Fortalezas: ${sorted[0].label} (${sorted[0].score}/100), ${sorted[1].label} (${sorted[1].score}/100)\n`;
    text += `Área de crecimiento: ${sorted[2].label} (${sorted[2].score}/100)\n`;

    if (data.targetRoleLabel && data.targetTools.length > 0) {
      const covered = data.targetTools.filter((t) => (data.toolProficiency[t] ?? 0) >= 2);
      const pct = Math.round((covered.length / data.targetTools.length) * 100);
      const gaps = data.targetTools.filter((t) => (data.toolProficiency[t] ?? 0) < 2);
      text += `\nStack: cubre ${pct}% de ${data.targetRoleLabel}.`;
      if (gaps.length > 0) text += ` Brechas: ${gaps.join(", ")}`;
    }
    return text;
  };

  if (loading) return <div className="py-4 text-center text-sm text-muted-foreground">Cargando reporte…</div>;
  if (!data) return null;

  if (!data.unlocked) {
    return (
      <Card className="border border-dashed opacity-70">
        <CardContent className="py-8 text-center space-y-3">
          <Lock className="h-10 w-10 mx-auto text-muted-foreground" />
          <p className="font-medium">Reporte Conductual Bloqueado</p>
          <p className="text-sm text-muted-foreground">
            Completa los 4 BOSS de la Fase 1 para desbloquear tu reporte conductual personalizado.
          </p>
        </CardContent>
      </Card>
    );
  }

  const sorted = BEHAVIORAL_KEYS
    .map((k) => ({
      key: k,
      score: data.scores[k] ?? 0,
      meta: DIMENSION_META.find((d) => d.key === k)!,
    }))
    .sort((a, b) => b.score - a.score);

  const strengths = sorted.slice(0, 2);
  const growth = sorted[sorted.length - 1];

  // Stack gap
  let stackPct = 0;
  let gapTools: string[] = [];
  if (data.targetTools.length > 0) {
    const covered = data.targetTools.filter((t) => (data.toolProficiency[t] ?? 0) >= 2);
    stackPct = Math.round((covered.length / data.targetTools.length) * 100);
    gapTools = data.targetTools.filter((t) => (data.toolProficiency[t] ?? 0) < 2);
  }

  return (
    <Card className="border-0 shadow-medium">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg flex items-center gap-2">
          🧠 Reporte Conductual
        </CardTitle>
        <Button variant="outline" size="sm" onClick={handleShare}>
          <Share2 className="h-4 w-4 mr-2" /> Compartir
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Strengths */}
        <div>
          <p className="text-sm font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-green-500" /> Tus fortalezas
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {strengths.map((s) => (
              <div key={s.key} className="rounded-lg border p-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">{s.meta.label}</span>
                  <Badge variant="secondary">{s.score}/100</Badge>
                </div>
                <Progress value={s.score} className="h-2" />
                <p className="text-xs text-muted-foreground">{s.meta.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Growth area */}
        <div>
          <p className="text-sm font-semibold mb-3 flex items-center gap-2">
            <TrendingDown className="h-4 w-4 text-amber-500" /> Área de crecimiento
          </p>
          <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 space-y-2">
            <div className="flex justify-between">
              <span className="text-sm font-medium">{growth.meta.label}</span>
              <Badge variant="outline">{growth.score}/100</Badge>
            </div>
            <Progress value={growth.score} className="h-2" />
            <p className="text-xs text-muted-foreground">
              Tu siguiente paso es: {growth.meta.improveTip}
            </p>
          </div>
        </div>

        {/* Stack gap */}
        {data.targetRoleLabel && data.targetTools.length > 0 && (
          <div>
            <p className="text-sm font-semibold mb-3 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-blue-500" /> Stack Gap — {data.targetRoleLabel}
            </p>
            <div className="rounded-lg border p-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Tu stack cubre</span>
                <span className="font-bold">{stackPct}%</span>
              </div>
              <Progress value={stackPct} className="h-2" />
              {gapTools.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  <span className="text-xs text-muted-foreground">Brechas:</span>
                  {gapTools.map((t) => (
                    <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BehavioralReport;
