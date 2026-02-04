import type { LogicNode } from '@shared/types';
import type { Edge } from '@xyflow/react';
import { isClauseOperator } from './isClauseOperator';

export const getNextClauseIdFromFalseEdge = (
  currentClauseId: string,
  getOutgoingEdges: (nodeId: string) => Edge[],
  getNode: (nodeId: string) => LogicNode,
  falseHandleId: string,
  conditionHandleId: string,
): string | null => {
  const outgoing = getOutgoingEdges(currentClauseId);

  // 1) строгий вариант: sourceHandle=false, targetHandle=condition (или отсутствует)
  const strict = outgoing.find((edge) => {
    if (edge.sourceHandle !== falseHandleId) return false;

    const okTargetHandle = edge.targetHandle === conditionHandleId || edge.targetHandle == null;
    if (!okTargetHandle) return false;

    const targetOperator = getNode(edge.target).type;
    return isClauseOperator(targetOperator);
  });

  if (strict) return strict.target;

  // 2) fallback: любое ребро с sourceHandle=false, ведущее в clause
  const loose = outgoing.find((edge) => {
    if (edge.sourceHandle !== falseHandleId) return false;
    const targetOperator = getNode(edge.target).type;
    return isClauseOperator(targetOperator);
  });

  return loose ? loose.target : null;
};
