import type { CreateSchemeResult, LogicNode, OperatorType } from '@shared/types';
import type { BuildOptions } from '@shared/types/buildOptions';
import type { Edge } from '@xyflow/react';
import type { Expression } from 'jsep';
import { HANDLE, KEYWORD_NODE, OP_NODE } from '../constants';

import {
  createEdgeFactory,
  createNodeFactory,
  isBinOpType,
  isIdentifier,
  isStartsWithClause,
  makeIdFactory,
  normalize,
  splitClauses,
} from '../helpers';
import { buildExpressionGraph } from './buildExpressionGraph';

const X_GAP = 220;
const Y_GAP = 90;
const CLAUSE_GAP = 260;

export function createSheme(expression: string): CreateSchemeResult {
  const createId = makeIdFactory();
  const normalizedExpression = normalize(expression);

  const nodes: LogicNode[] = [];
  const edges: Edge[] = [];

  const addEdge = createEdgeFactory(edges, createId);
  const { ensureInputNode, createOperatorNode } = createNodeFactory({
    nodes,
    createId,
    yGap: Y_GAP,
  });

  const buildGraph = (exprOrAst: string | Expression, options: BuildOptions) =>
    buildExpressionGraph({
      exprOrAst,
      options,
      xGap: X_GAP,
      ensureInputNode,
      createOperatorNode,
      addEdge,
      isIdentifier,
      isBinOpType,
      opNodeByToken: OP_NODE,
    });

  if (!isStartsWithClause(normalizedExpression)) {
    buildGraph(normalizedExpression, { yBase: 0, allowCallExpression: false });
    return { nodes, edges };
  }

  const clauses = splitClauses(normalizedExpression);

  let previousClauseNodeId: string | null = null;

  for (let clauseIndex = 0; clauseIndex < clauses.length; clauseIndex++) {
    const clause = clauses[clauseIndex];
    const yBase = clauseIndex * CLAUSE_GAP;

    const { conditionRoot, maxX } = (() => {
      if (clause.condition != null && clause.condition.length > 0) {
        const built = buildGraph(clause.condition, { yBase, allowCallExpression: true });
        return { conditionRoot: built.root, maxX: built.maxX };
      }

      const emptyCondition = createOperatorNode('input', 'EMPTY', { x: 0, y: yBase });
      return { conditionRoot: emptyCondition, maxX: 0 };
    })();

    const keywordMeta = KEYWORD_NODE[clause.kind];
    const clauseOperator: OperatorType = keywordMeta?.type ?? clause.kind;
    const clauseLabel: string = keywordMeta?.label ?? clause.kind.toUpperCase();

    const clauseNodeX = maxX + X_GAP;
    const clauseNodeY = conditionRoot.y;

    const clauseNode = createOperatorNode(clauseOperator, clauseLabel, {
      x: clauseNodeX,
      y: clauseNodeY,
      expression: clause.raw,
    });

    addEdge({
      source: conditionRoot.id,
      target: clauseNode.id,
      targetHandle: HANDLE.CONDITION,
    });

    if (previousClauseNodeId != null) {
      addEdge({
        source: previousClauseNodeId,
        sourceHandle: HANDLE.FALSE,
        target: clauseNode.id,
        targetHandle: HANDLE.ELSE,
      });
    }

    previousClauseNodeId = clauseNode.id;
  }

  return { nodes, edges };
}
