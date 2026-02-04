import type { Edge } from '@xyflow/react';
import { HANDLE } from '../constants/handle';

export const getBinaryOperandsEdges = (
  incomingEdges: Edge[],
  operatorNodeId: string,
): { firstOperandEdge: Edge; secondOperandEdge: Edge } => {
  const firstOperandEdge = incomingEdges.find((e) => e.targetHandle === HANDLE.BIN_IN_1);
  const secondOperandEdge = incomingEdges.find((e) => e.targetHandle === HANDLE.BIN_IN_2);

  if (!firstOperandEdge || !secondOperandEdge) {
    throw new Error(
      `Binary node "${operatorNodeId}" must have two inputs with targetHandle "${HANDLE.BIN_IN_1}" and "${HANDLE.BIN_IN_2}"`,
    );
  }

  return { firstOperandEdge, secondOperandEdge };
};
