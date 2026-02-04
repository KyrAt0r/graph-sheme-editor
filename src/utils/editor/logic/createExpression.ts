import type { LogicNode } from '@shared/types';
import type { Edge } from '@xyflow/react';

import { CLAUSE_PREFIX, HANDLE } from '../constants';
import {
  buildGraphIndex,
  getBinaryOperandsEdges,
  getClauseConditionEdge,
  getClauseNodes,
  getNextClauseIdFromFalseEdge,
  getRootNodeId,
  getStartClauseNode,
  isBinaryOperator,
  isClauseOperator,
  shouldWrapBinaryExpressionInParentheses,
} from '../helpers';

type NodeMap = Map<string, LogicNode>;

export const createExpression = (nodes: LogicNode[], edges: Edge[]): string => {
  const nodeById: NodeMap = new Map(nodes.map((node) => [node.id, node]));
  const { incomingEdges, outgoingEdges } = buildGraphIndex(edges);

  const getNode = (nodeId: string): LogicNode => {
    const node = nodeById.get(nodeId);
    if (!node) throw new Error(`Узел не найден: ${nodeId}`);
    return node;
  };

  const getIncomingEdges = (targetNodeId: string): Edge[] => incomingEdges.get(targetNodeId) ?? [];
  const getOutgoingEdges = (sourceNodeId: string): Edge[] => outgoingEdges.get(sourceNodeId) ?? [];

  const expressionMemo = new Map<string, string>();

  const buildNodeExpression = (nodeId: string): string => {
    const cached = expressionMemo.get(nodeId);
    if (cached != null) return cached;

    const node = getNode(nodeId);
    const operator = node.type;

    if (operator === 'input') {
      const value = node.data?.expression ?? node.data?.label ?? '';
      expressionMemo.set(nodeId, value);
      return value;
    }

    if (operator === 'not') {
      const incoming = getIncomingEdges(nodeId);
      if (incoming.length !== 1) {
        throw new Error(
          `Узел NOT "${nodeId}" должен иметь ровно одно входящее ребро, получено: ${incoming.length}`,
        );
      }

      const childNodeId = incoming[0].source;
      const childNode = getNode(childNodeId);
      const childExpression = buildNodeExpression(childNodeId);

      const result = childNode.type === 'input' ? `!${childExpression}` : `!(${childExpression})`;

      expressionMemo.set(nodeId, result);
      return result;
    }

    if (isBinaryOperator(operator)) {
      const incoming = getIncomingEdges(nodeId);
      const { firstOperandEdge, secondOperandEdge } = getBinaryOperandsEdges(incoming, nodeId);

      const leftExpression = buildNodeExpression(firstOperandEdge.source);
      const rightExpression = buildNodeExpression(secondOperandEdge.source);

      const operatorToken = operator === 'and' ? '&&' : '||';
      const rawExpression = `${leftExpression}${operatorToken}${rightExpression}`;

      const mustWrap = shouldWrapBinaryExpressionInParentheses(getOutgoingEdges(nodeId));
      const result = mustWrap ? `(${rawExpression})` : rawExpression;

      expressionMemo.set(nodeId, result);
      return result;
    }

    if (isClauseOperator(operator)) {
      const conditionEdge = getClauseConditionEdge(getIncomingEdges(nodeId), nodeId, HANDLE.CONDITION);
      const conditionExpression = buildNodeExpression(conditionEdge.source);

      const keyword = CLAUSE_PREFIX[operator];
      const result = `${keyword}(${conditionExpression})`;

      expressionMemo.set(nodeId, result);
      return result;
    }

    throw new Error(`Неподдерживаемый тип узла: ${String(operator)}`);
  };

  const clauseNodes = getClauseNodes(nodes);
  if (clauseNodes.length > 0) {
    const startNode = getStartClauseNode(clauseNodes, (id) => getIncomingEdges(id), HANDLE.FALSE);
    const visited = new Set<string>();
    const parts: string[] = [];

    let currentClauseId: string | null = startNode.id;

    while (currentClauseId != null) {
      if (visited.has(currentClauseId)) break;
      visited.add(currentClauseId);

      parts.push(buildNodeExpression(currentClauseId));

      currentClauseId = getNextClauseIdFromFalseEdge(
        currentClauseId,
        getOutgoingEdges,
        getNode,
        HANDLE.FALSE,
        HANDLE.CONDITION,
      );
    }

    return parts.join('');
  }

  const rootNodeId = getRootNodeId(nodes, edges);
  if (rootNodeId == null) {
    const onlyInput = nodes.find((n) => n.type === 'input');
    return onlyInput ? (onlyInput.data?.expression ?? onlyInput.data?.label ?? '') : '';
  }

  return buildNodeExpression(rootNodeId);
};
