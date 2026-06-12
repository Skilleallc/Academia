import { supabase } from "@/integrations/supabase/client";

// All progress writes now go through SECURITY DEFINER RPCs on the server.
// The server validates node IDs, computes XP/dimension deltas from
// node_catalog, applies multipliers (streak, traits, prestige), and prevents
// arbitrary self-reported values. Clients no longer write to dimension_events,
// user_node_progress, user_boss_progress or user_phase_progress directly.

export interface ProgressResult {
  success: boolean;
  xp_gained: number;
  new_level: number;
  breakdown?: string[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const rpc = supabase.rpc as any;

export async function onNodeCompleted(
  _userId: string,
  nodeId: string,
  _pathId: string,
  _phase: number,
): Promise<ProgressResult | null> {
  const { data, error } = await rpc("complete_node", { _node_id: nodeId });
  if (error) {
    console.error("complete_node error", error);
    return null;
  }
  return data as ProgressResult;
}

export async function onBossCompleted(
  _userId: string,
  bossId: string,
  firstAttempt: boolean,
): Promise<ProgressResult | null> {
  const { data, error } = await rpc("complete_boss", { _boss_id: bossId, _first_attempt: firstAttempt });
  if (error) {
    console.error("complete_boss error", error);
    return null;
  }
  return data as ProgressResult;
}

export async function onBossFailed(_userId: string, bossId: string) {
  const { error } = await rpc("fail_boss", { _boss_id: bossId });
  if (error) console.error("fail_boss error", error);
}

export async function onBossAbandoned(_userId: string, _bossId: string) {
  // Server-side abandon penalty is applied by a scheduled job. No client write.
}

export async function onSideQuestCompleted(
  _userId: string,
  questId: string,
  bossId: string,
): Promise<ProgressResult | null> {
  const { data, error } = await rpc("complete_side_quest", { _quest_id: questId, _boss_id: bossId });
  if (error) {
    console.error("complete_side_quest error", error);
    return null;
  }
  return data as ProgressResult;
}

export async function onSessionStarted(_userId: string) {
  const { error } = await rpc("record_session");
  if (error) console.error("record_session error", error);
}

export async function onDeliverableSubmitted(_userId: string, _type: string) {
  // Server-side reward via dedicated RPC once moderation flow ships.
}

export async function onGuildAction(_userId: string, _actionType: string) {
  // Server-side reward via dedicated RPC once guild ships.
}

export async function recalculateAllDimensions(_userId: string) {
  // Dimensions are recomputed server-side as dimension_events are inserted.
}
