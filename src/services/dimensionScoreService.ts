import { supabase } from "@/integrations/supabase/client";

// All progress writes now go through SECURITY DEFINER RPCs on the server.
// Clients no longer write directly to dimension_events, user_node_progress,
// user_boss_progress, user_phase_progress. The server validates node IDs,
// computes XP/dimension deltas from the node_catalog table, and prevents
// arbitrary self-reported values.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const rpc = supabase.rpc as any;

export async function onNodeCompleted(_userId: string, nodeId: string, _pathId: string, _phase: number) {
  const { error } = await rpc("complete_node", { _node_id: nodeId });
  if (error) console.error("complete_node error", error);
}

export async function onBossCompleted(_userId: string, bossId: string, firstAttempt: boolean) {
  const { error } = await rpc("complete_boss", { _boss_id: bossId, _first_attempt: firstAttempt });
  if (error) console.error("complete_boss error", error);
}

export async function onBossFailed(_userId: string, bossId: string) {
  const { error } = await rpc("fail_boss", { _boss_id: bossId });
  if (error) console.error("fail_boss error", error);
}

export async function onBossAbandoned(_userId: string, _bossId: string) {
  // Server-side abandon penalty is applied by a scheduled job (not exposed to clients
  // to prevent self-application). No-op on client.
}

export async function onSideQuestCompleted(_userId: string, questId: string, bossId: string) {
  const { error } = await rpc("complete_side_quest", { _quest_id: questId, _boss_id: bossId });
  if (error) console.error("complete_side_quest error", error);
}

export async function onSessionStarted(_userId: string) {
  const { error } = await rpc("record_session");
  if (error) console.error("record_session error", error);
}

export async function onDeliverableSubmitted(_userId: string, _type: string) {
  // Deliverables are awarded server-side once moderation flow is added.
  // Direct client-side dimension writes are no longer permitted.
}

export async function onGuildAction(_userId: string, _actionType: string) {
  // Guild rewards will be awarded server-side via dedicated RPC once the guild
  // feature ships. No direct client write is allowed.
}

export async function recalculateAllDimensions(_userId: string) {
  // Dimensions are now recomputed server-side as dimension_events are inserted.
  // This client function is a no-op kept for backward compatibility.
}
