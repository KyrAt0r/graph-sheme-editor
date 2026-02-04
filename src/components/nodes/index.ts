import type { NodeTypes } from '@xyflow/react';
import { AndNode } from './AndNode';
import { ElsifNode } from './ElsifNode';
import { IfNode } from './IfNode';
import { InNode } from './InNode';
import { NotNode } from './NotNode';
import { OrNode } from './OrNode';

export const nodeTypes: NodeTypes = {
  if: IfNode,
  elsif: ElsifNode,
  and: AndNode,
  or: OrNode,
  not: NotNode,
  input: InNode,
};
