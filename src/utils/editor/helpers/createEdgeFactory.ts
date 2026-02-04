import type { Edge } from '@xyflow/react';

export const createEdgeFactory = (edges: Edge[], createId: (prefix: string) => string) => {
  return (params: Omit<Edge, 'id'>): void => {
    edges.push({ id: createId('e'), ...params });
  };
};
