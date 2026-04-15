import { TreeNode, NodeStatus, PathId, PhaseKey, ClassChoice } from "@/data/careerTreeData";

export interface TreeState {
  nodeStatuses: Record<string, NodeStatus>;
  profile: Record<string, unknown> | null;
  unlockedPhases: Set<number>;
  chosenClass: ClassChoice | null;
  selectedPath: PathId | null;
  selectedNode: TreeNode | null;
  hoveredNode: string | null;
  bossModalNode: TreeNode | null;
}
