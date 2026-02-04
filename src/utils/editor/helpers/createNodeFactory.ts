import type { BuildRef, LogicNode, NodeData, OperatorType } from '@shared/types';

type CreateNodeFactoryParams = {
  nodes: LogicNode[];
  createId: (prefix: string) => string;
  yGap: number;
};

export const createNodeFactory = ({ nodes, createId, yGap }: CreateNodeFactoryParams) => {
  const inputIdByName = new Map<string, string>();
  const positionById = new Map<string, { x: number; y: number }>();

  const pushNode = (node: LogicNode): void => {
    nodes.push(node);
    positionById.set(node.id, { x: node.position.x, y: node.position.y });
  };

  const getPosition = (nodeId: string): { x: number; y: number } =>
    positionById.get(nodeId) ?? { x: 0, y: 0 };

  const ensureInputNode = (name: string, yBase: number, leafIndexRef: { v: number }): BuildRef => {
    const existingId = inputIdByName.get(name);
    if (existingId != null) {
      const pos = getPosition(existingId);
      return { id: existingId, x: pos.x, y: pos.y };
    }

    const nodeId = createId(`in:${name}`);
    inputIdByName.set(name, nodeId);

    const x = 0;
    const y = yBase + leafIndexRef.v * yGap;
    leafIndexRef.v += 1;

    pushNode({
      id: nodeId,
      type: 'input',
      position: { x, y },
      data: { label: name, operator: 'input' } satisfies NodeData,
    });

    return { id: nodeId, x, y };
  };

  const createOperatorNode = (
    operator: OperatorType,
    label: string,
    params: { x: number; y: number; expression?: string },
  ): BuildRef => {
    const nodeId = createId(operator);

    pushNode({
      id: nodeId,
      type: operator,
      position: { x: params.x, y: params.y },
      data: { label, operator, expression: params.expression } satisfies NodeData,
    });

    return { id: nodeId, x: params.x, y: params.y };
  };

  return { ensureInputNode, createOperatorNode };
};
