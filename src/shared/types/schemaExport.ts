import type { Edge } from '@xyflow/react';
import type { LogicNode } from './logicNode.ts';

export type SchemaExport = {
  version: string;
  nodes: LogicNode[];
  edges: Edge[];
  viewport?: {
    x: number;
    y: number;
    zoom: number;
  };
};
