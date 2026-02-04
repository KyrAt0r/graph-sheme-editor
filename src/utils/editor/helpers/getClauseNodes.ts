import type { LogicNode } from '@shared/types';
import { isClauseOperator } from './isClauseOperator';

export const getClauseNodes = (nodes: LogicNode[]): LogicNode[] =>
  nodes.filter((node): boolean => isClauseOperator(node.type));
