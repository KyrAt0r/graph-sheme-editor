import type { LogicNode, SchemaExport } from '@shared/types';
import type { ReactFlowInstance } from '@xyflow/react';

export const exportSchema = (rfInstance: ReactFlowInstance<LogicNode>): string => {
  const flow = rfInstance.toObject();

  const schema: SchemaExport = {
    version: '1.0',
    nodes: flow.nodes,
    edges: flow.edges,
    viewport: flow.viewport,
  };

  return JSON.stringify(schema, null, 2);
};
