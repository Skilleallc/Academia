import { supabase } from "@/integrations/supabase/client";
import { NODE_MAP, DIMENSION_META, DIMENSION_MAP, SYNERGY_BONUSES } from "@/data/careerTreeData";

const clampDim = (key: string, value: number): number => {
  const meta = DIMENSION_MAP[key];
  if (!meta) return Math.max(0, Math.min(100, value));
  return Math.max(meta.floor, Math.min(100, value));
};

const applyDeltas = async (
  userId: string,
  deltas: { dimension: string; delta: number }[],
  source: string
) => {
  // Insert dimension events
  const events = deltas.map((d) => ({
    user_id: userId,
    dimension: d.dimension,
    delta: d.delta,
    source,
  }));
  if (events.length > 0) {
    await supabase.from("dimension_events").insert(events);
  }

  // Fetch current profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (!profile) return;

  // Calculate new values
  const updates: Record<string, number> = {};
  for (const d of deltas) {
    const currentVal = (profile as Record<string, unknown>)[d.dimension] as number ?? 0;
    updates[d.dimension] = clampDim(d.dimension, currentVal + d.delta);
  }

  // Recalculate dim_technical_capital if sub-scores changed
  if (updates.dim_tc_it_foundations !== undefined || updates.dim_tc_tool_stack !== undefined || updates.dim_tc_stack_relevance !== undefined) {
    const itf = updates.dim_tc_it_foundations ?? profile.dim_tc_it_foundations;
    const ts = updates.dim_tc_tool_stack ?? profile.dim_tc_tool_stack;
    const sr = updates.dim_tc_stack_relevance ?? profile.dim_tc_stack_relevance;
    updates.dim_technical_capital = clampDim("dim_technical_capital", itf * 0.3 + ts * 0.4 + sr * 0.3);
  }

  updates.dimensions_updated_at = Date.now() as unknown as number; // Will be cast

  await supabase
    .from("profiles")
    .update({ ...updates, dimensions_updated_at: new Date().toISOString() })
    .eq("id", userId);
};

export async function onNodeCompleted(userId: string, nodeId: string, pathId: string, phase: number) {
  const node = NODE_MAP[nodeId];
  if (!node) return;

  // Update node progress
  await supabase.from("user_node_progress").upsert({
    user_id: userId,
    node_id: nodeId,
    path_id: pathId,
    phase,
    status: "completed",
    completed_at: new Date().toISOString(),
    xp_earned: node.xp,
  }, { onConflict: "user_id,node_id" });

  // Apply dimension deltas
  if (node.dimensionDeltas.length > 0) {
    await applyDeltas(userId, node.dimensionDeltas, `node:${nodeId}`);
  }

  // Update XP and activity
  const { data: profile } = await supabase.from("profiles").select("total_xp").eq("id", userId).single();
  if (profile) {
    await supabase.from("profiles").update({
      total_xp: profile.total_xp + node.xp,
      last_activity_at: new Date().toISOString(),
    }).eq("id", userId);
  }

  await updateStreak(userId);
}

export async function onBossCompleted(userId: string, bossId: string, firstAttempt: boolean) {
  const node = NODE_MAP[bossId];
  if (!node) return;

  let bonusXp = 0;
  const deltas = [...node.dimensionDeltas];

  if (firstAttempt) {
    bonusXp = 50;
    deltas.push({ dimension: "dim_execution_capital", delta: 5 });
  }

  // Update boss progress
  await supabase.from("user_boss_progress").upsert({
    user_id: userId,
    boss_id: bossId,
    completed: true,
    completed_at: new Date().toISOString(),
    first_attempt_success: firstAttempt,
    xp_earned: node.xp + bonusXp,
  }, { onConflict: "user_id,boss_id" });

  // Apply deltas
  if (deltas.length > 0) {
    await applyDeltas(userId, deltas, `boss:${bossId}`);
  }

  // Update XP
  const { data: profile } = await supabase.from("profiles").select("total_xp").eq("id", userId).single();
  if (profile) {
    await supabase.from("profiles").update({
      total_xp: profile.total_xp + node.xp + bonusXp,
      last_activity_at: new Date().toISOString(),
    }).eq("id", userId);
  }

  // Check synergy bonuses
  for (const synergy of SYNERGY_BONUSES) {
    if (synergy.triggerBosses.includes(bossId)) {
      const { data: bosses } = await supabase
        .from("user_boss_progress")
        .select("boss_id")
        .eq("user_id", userId)
        .eq("completed", true)
        .in("boss_id", synergy.triggerBosses);

      if (bosses && bosses.length === synergy.triggerBosses.length) {
        await applyDeltas(userId, synergy.deltas, `synergy:${synergy.id}`);
        const { data: p2 } = await supabase.from("profiles").select("total_xp").eq("id", userId).single();
        if (p2) {
          await supabase.from("profiles").update({ total_xp: p2.total_xp + synergy.xp }).eq("id", userId);
        }
      }
    }
  }

  // Check phase unlock conditions
  await checkPhaseUnlocks(userId);
  await updateStreak(userId);
}

export async function onBossFailed(userId: string, bossId: string) {
  const { data: existing } = await supabase
    .from("user_boss_progress")
    .select("attempts")
    .eq("user_id", userId)
    .eq("boss_id", bossId)
    .single();

  await supabase.from("user_boss_progress").upsert({
    user_id: userId,
    boss_id: bossId,
    attempts: (existing?.attempts ?? 0) + 1,
    completed: false,
  }, { onConflict: "user_id,boss_id" });
}

export async function onBossAbandoned(userId: string, bossId: string) {
  // Triggered if 7+ days pass since boss failure without retry
  await applyDeltas(userId, [
    { dimension: "dim_resilience", delta: -10 },
  ], `abandon:${bossId}`);
}

export async function onSideQuestCompleted(userId: string, _questId: string, bossId: string) {
  const deltas = [
    { dimension: "dim_resilience", delta: 20 },
    { dimension: "dim_ownership", delta: 8 },
    { dimension: "dim_execution_capital", delta: 8 },
  ];
  await applyDeltas(userId, deltas, `sidequest:${_questId}`);

  const node = NODE_MAP[bossId];
  const sqXp = node?.sideQuestXp ?? 200;
  const { data: profile } = await supabase.from("profiles").select("total_xp").eq("id", userId).single();
  if (profile) {
    await supabase.from("profiles").update({ total_xp: profile.total_xp + sqXp }).eq("id", userId);
  }
}

export async function onSessionStarted(userId: string) {
  await updateStreak(userId);
  await recalculateConsistency(userId);
  await supabase.from("profiles").update({ last_activity_at: new Date().toISOString() }).eq("id", userId);
}

export async function onDeliverableSubmitted(userId: string, _type: string) {
  await applyDeltas(userId, [
    { dimension: "dim_ownership", delta: 10 },
    { dimension: "dim_execution_capital", delta: 5 },
  ], `deliverable:${_type}`);
}

export async function onGuildAction(userId: string, actionType: string) {
  const deltaMap: Record<string, { dimension: string; delta: number }[]> = {
    raid_session: [{ dimension: "dim_ownership", delta: 5 }],
    referral_sent: [{ dimension: "dim_market_readiness", delta: 5 }],
    project_completed: [
      { dimension: "dim_execution_capital", delta: 10 },
      { dimension: "dim_ownership", delta: 10 },
    ],
  };
  const deltas = deltaMap[actionType];
  if (deltas) {
    await applyDeltas(userId, deltas, `guild:${actionType}`);
  }
}

export async function recalculateAllDimensions(userId: string) {
  // Read all dimension events
  const { data: events } = await supabase
    .from("dimension_events")
    .select("dimension, delta")
    .eq("user_id", userId);

  if (!events) return;

  // Start from defaults
  const scores: Record<string, number> = {};
  for (const m of DIMENSION_META) {
    scores[m.key] = m.defaultValue;
  }

  // Sum all deltas
  for (const e of events) {
    if (scores[e.dimension] !== undefined) {
      scores[e.dimension] += e.delta;
    }
  }

  // Recalculate technical capital
  scores.dim_technical_capital = scores.dim_tc_it_foundations * 0.3 + scores.dim_tc_tool_stack * 0.4 + scores.dim_tc_stack_relevance * 0.3;

  // Clamp all
  for (const key of Object.keys(scores)) {
    scores[key] = clampDim(key, scores[key]);
  }

  await supabase.from("profiles").update({
    ...scores,
    dimensions_updated_at: new Date().toISOString(),
  }).eq("id", userId);
}

// ─── Internal helpers ───

async function updateStreak(userId: string) {
  const { data: profile } = await supabase
    .from("profiles")
    .select("streak_current, streak_longest, streak_multiplier, last_activity_at")
    .eq("id", userId)
    .single();

  if (!profile) return;

  const now = new Date();
  const last = profile.last_activity_at ? new Date(profile.last_activity_at) : null;

  let newStreak = profile.streak_current;
  let newLongest = profile.streak_longest;
  let newMultiplier = profile.streak_multiplier;

  if (last) {
    const diffDays = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays <= 1) {
      if (diffDays === 1) newStreak += 1;
    } else {
      newStreak = 1;
      newMultiplier = 1.0;
    }
  } else {
    newStreak = 1;
  }

  if (newStreak > newLongest) newLongest = newStreak;

  // Multiplier tiers
  if (newStreak >= 21) newMultiplier = 1.5;
  else if (newStreak >= 14) newMultiplier = 1.35;
  else if (newStreak >= 7) newMultiplier = 1.2;
  else newMultiplier = 1.0;

  await supabase.from("profiles").update({
    streak_current: newStreak,
    streak_longest: newLongest,
    streak_multiplier: newMultiplier,
  }).eq("id", userId);
}

async function recalculateConsistency(userId: string) {
  const fourWeeksAgo = new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString();
  const { data: events } = await supabase
    .from("dimension_events")
    .select("created_at")
    .eq("user_id", userId)
    .gte("created_at", fourWeeksAgo);

  const sessionCount = events?.length ?? 0;
  const sessionsPerWeek = sessionCount / 4;

  let targetConsistency: number;
  if (sessionsPerWeek >= 3) targetConsistency = 85 + Math.min(15, sessionsPerWeek * 2);
  else if (sessionsPerWeek >= 1) targetConsistency = 50 + sessionsPerWeek * 10;
  else targetConsistency = 30;

  targetConsistency = clampDim("dim_consistency", targetConsistency);

  await supabase.from("profiles").update({ dim_consistency: targetConsistency }).eq("id", userId);
}

async function checkPhaseUnlocks(userId: string) {
  // Check Phase 1 unlock: boss-0 completed
  const { data: boss0 } = await supabase
    .from("user_boss_progress")
    .select("completed")
    .eq("user_id", userId)
    .eq("boss_id", "boss-0")
    .eq("completed", true)
    .single();

  if (boss0) {
    await supabase.from("user_phase_progress").upsert({
      user_id: userId,
      phase: 1,
      unlocked_at: new Date().toISOString(),
    }, { onConflict: "user_id,phase" });
  }

  // Check Phase 2 unlock: all 4 phase-1 bosses
  const p1Bosses = ["boss-1i", "boss-1v", "boss-1g", "boss-1o"];
  const { data: completed1 } = await supabase
    .from("user_boss_progress")
    .select("boss_id")
    .eq("user_id", userId)
    .eq("completed", true)
    .in("boss_id", p1Bosses);

  if (completed1 && completed1.length === 4) {
    await supabase.from("user_phase_progress").upsert({
      user_id: userId,
      phase: 2,
      unlocked_at: new Date().toISOString(),
    }, { onConflict: "user_id,phase" });
  }

  // Check Phase 3 unlock: 3+ phase-2 paths completed
  const p2Bosses = ["boss-n1","boss-n2","boss-n3","boss-n4","boss-a1","boss-a2","boss-a3","boss-a4"];
  const { data: completed2 } = await supabase
    .from("user_boss_progress")
    .select("boss_id")
    .eq("user_id", userId)
    .eq("completed", true)
    .in("boss_id", p2Bosses);

  if (completed2 && completed2.length >= 3) {
    await supabase.from("user_phase_progress").upsert({
      user_id: userId,
      phase: 3,
      unlocked_at: new Date().toISOString(),
    }, { onConflict: "user_id,phase" });
  }
}
