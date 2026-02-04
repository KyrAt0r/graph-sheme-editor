import type { Edge } from '@xyflow/react';
import { getEdgeStyle } from './getEdgeStyle';

export const withStyledEdge = (edge: Edge): Edge => ({
  ...edge,
  ...getEdgeStyle(edge),
});
