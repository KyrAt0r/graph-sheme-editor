import type { LogicNode } from '@shared/types';
import type { Edge } from '@xyflow/react';

export const getStartClauseNode = (
  clauseNodes: LogicNode[],
  getIncomingEdges: (nodeId: string) => Edge[],
  falseHandleId: string,
): LogicNode => {
  const hasIncomingFalse = (nodeId: string) =>
    getIncomingEdges(nodeId).some((e) => e.sourceHandle === falseHandleId);

  return (
    clauseNodes.find((n) => n.type === 'if' && !hasIncomingFalse(n.id)) ??
    clauseNodes.find((n) => n.type === 'if') ??
    clauseNodes[0]
  );
};
