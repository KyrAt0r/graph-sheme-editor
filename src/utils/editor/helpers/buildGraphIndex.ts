import type { Edge } from '@xyflow/react';

export const buildGraphIndex = (edges: Edge[]) => {
  const incomingEdges = new Map<string, Edge[]>();
  const outgoingEdges = new Map<string, Edge[]>();

  for (const edge of edges) {
    const incoming = incomingEdges.get(edge.target) ?? [];
    incoming.push(edge);
    incomingEdges.set(edge.target, incoming);

    const outgoing = outgoingEdges.get(edge.source) ?? [];
    outgoing.push(edge);
    outgoingEdges.set(edge.source, outgoing);
  }

  return { incomingEdges, outgoingEdges };
};
