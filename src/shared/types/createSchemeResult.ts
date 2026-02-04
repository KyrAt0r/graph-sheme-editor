import type { Edge } from '@xyflow/react';

import type { LogicNode } from './logicNode.ts';

export type CreateSchemeResult = {
  nodes: LogicNode[];
  edges: Edge[];
};
