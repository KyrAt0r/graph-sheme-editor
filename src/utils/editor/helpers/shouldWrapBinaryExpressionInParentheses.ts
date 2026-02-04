import type { Edge } from '@xyflow/react';

export const shouldWrapBinaryExpressionInParentheses = (outgoingEdges: Edge[]): boolean =>
  outgoingEdges.length > 0;
