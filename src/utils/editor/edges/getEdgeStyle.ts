import type { Edge } from '@xyflow/react';
import { MarkerType } from '@xyflow/react';
import { HANDLE } from '../constants';

export const getEdgeStyle = (edge: Edge): Partial<Edge> => {
  if (edge.targetHandle === HANDLE.CONDITION) {
    return {
      style: {
        stroke: 'var(--color-edge-condition)',
        strokeWidth: 1,
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: 'var(--color-edge-condition)',
      },
    };
  }

  if (edge.sourceHandle === HANDLE.TRUE) {
    return {
      style: {
        stroke: 'var(--color-edge-true)',
        strokeWidth: 1,
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: 'var(--color-edge-true)',
      },
    };
  }

  if (edge.sourceHandle === HANDLE.FALSE) {
    return {
      style: {
        stroke: 'var(--color-edge-false)',
        strokeWidth: 1,
        strokeDasharray: '6 4',
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: 'var(--color-edge-false)',
      },
    };
  }

  return {
    style: {
      stroke: 'var(--color-edge-default)',
      strokeWidth: 1,
    },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: 'var(--color-edge-default)',
    },
  };
};
