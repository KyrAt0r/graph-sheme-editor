import type { LogicNode } from '@shared/types';
import type { Edge } from '@xyflow/react';

export const getRootNodeId = (nodes: LogicNode[], edges: Edge[]): string | null => {
  const sources = new Set(edges.map((e) => e.source));

  const rootCandidates = nodes
    .filter((node) => !sources.has(node.id))
    .filter((node) => node.type !== 'input');

  if (rootCandidates.length === 0) return null;

  const best = rootCandidates.reduce((prev, cur) => (cur.position.x > prev.position.x ? cur : prev));

  return best.id;
};
