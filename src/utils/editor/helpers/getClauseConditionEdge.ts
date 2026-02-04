import type { Edge } from '@xyflow/react';

export const getClauseConditionEdge = (
  incomingEdges: Edge[],
  clauseNodeId: string,
  conditionHandleId: string,
): Edge => {
  const edge = incomingEdges.find((e) => e.targetHandle === conditionHandleId);
  if (!edge) {
    throw new Error(
      `Clause node "${clauseNodeId}" has no condition incoming edge (targetHandle="${conditionHandleId}")`,
    );
  }
  return edge;
};
