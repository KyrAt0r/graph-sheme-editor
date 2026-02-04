import type { Connection, Edge } from '@xyflow/react';

export const toConnection = (value: Edge | Connection): Connection => ({
  source: value.source,
  target: value.target,
  sourceHandle: value.sourceHandle ?? null,
  targetHandle: value.targetHandle ?? null,
});
