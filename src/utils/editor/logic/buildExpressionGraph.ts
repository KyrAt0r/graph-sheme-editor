import type { BinOp, BuildOptions, BuildRef, OperatorType } from '@shared/types';
import type { Edge } from '@xyflow/react';
import type {
  BinaryExpression,
  CallExpression,
  Compound,
  Expression,
  Identifier,
  UnaryExpression,
} from 'jsep';
import { HANDLE } from '@utils/editor/constants';

import jsep from 'jsep';

const isCompound = (expr: Expression): expr is Compound => expr.type === 'Compound';
const isUnaryExpression = (expr: Expression): expr is UnaryExpression => expr.type === 'UnaryExpression';
const isBinaryExpression = (expr: Expression): expr is BinaryExpression => expr.type === 'BinaryExpression';
const isCallExpression = (expr: Expression): expr is CallExpression => expr.type === 'CallExpression';

export const buildExpressionGraph = (params: {
  exprOrAst: string | Expression;
  options: BuildOptions;
  xGap: number;
  ensureInputNode: (name: string, yBase: number, leafIndexRef: { v: number }) => BuildRef;
  createOperatorNode: (
    operator: OperatorType,
    label: string,
    params: {
      x: number;
      y: number;
      expression?: string;
    },
  ) => BuildRef;
  addEdge: (params: Omit<Edge, 'id'>) => void;
  isIdentifier: (e: Expression) => e is Identifier;
  isBinOpType: (t: OperatorType) => t is BinOp;
  opNodeByToken: Record<string, { type: OperatorType; label: string }>;
}): { root: BuildRef; maxX: number } => {
  const {
    exprOrAst,
    options,
    xGap,
    ensureInputNode,
    createOperatorNode,
    addEdge,
    isIdentifier,
    isBinOpType,
    opNodeByToken,
  } = params;

  const ast: Expression = typeof exprOrAst === 'string' ? jsep(exprOrAst) : exprOrAst;

  const stack: BuildRef[] = [];
  const leafIndexRef = { v: 0 };
  let maxX = 0;

  const popOperand = (): BuildRef => {
    const operand = stack.pop();
    if (!operand) throw new Error('Некорректное выражение: не хватает операнда');
    return operand;
  };

  const walk = (expr: Expression): void => {
    if (isCompound(expr)) {
      for (const item of expr.body ?? []) walk(item);
      return;
    }

    if (isIdentifier(expr)) {
      const name = expr.name;
      stack.push(ensureInputNode(name, options.yBase, leafIndexRef));
      return;
    }

    if (isUnaryExpression(expr)) {
      walk(expr.argument);

      const argumentRef = popOperand();
      const operatorToken = String(expr.operator);

      const x = argumentRef.x + xGap;
      const y = argumentRef.y;

      if (operatorToken === '!') {
        const notNode = createOperatorNode('not', 'NOT', { x, y });
        maxX = Math.max(maxX, x);

        addEdge({ source: argumentRef.id, target: notNode.id });
        stack.push(notNode);
        return;
      }

      const unknownUnaryNode = createOperatorNode('input', `UNARY(${operatorToken})`, { x, y });
      maxX = Math.max(maxX, x);

      addEdge({ source: argumentRef.id, target: unknownUnaryNode.id });
      stack.push(unknownUnaryNode);
      return;
    }

    if (isBinaryExpression(expr)) {
      walk(expr.left);
      walk(expr.right);

      const rightOperandRef = popOperand();
      const leftOperandRef = popOperand();

      const operatorToken = String(expr.operator);
      const operatorMeta = opNodeByToken[operatorToken];

      const operatorType: OperatorType = operatorMeta?.type ?? 'input';
      const operatorLabel: string = operatorMeta?.label ?? `OP(${operatorToken})`;

      const x = Math.max(leftOperandRef.x, rightOperandRef.x) + xGap;
      const y = (leftOperandRef.y + rightOperandRef.y) / 2;

      const operatorNode = createOperatorNode(operatorType, operatorLabel, { x, y });
      maxX = Math.max(maxX, x);

      if (isBinOpType(operatorType)) {
        addEdge({ source: leftOperandRef.id, target: operatorNode.id, targetHandle: HANDLE.BIN_IN_1 });
        addEdge({ source: rightOperandRef.id, target: operatorNode.id, targetHandle: HANDLE.BIN_IN_2 });
      }

      stack.push(operatorNode);
      return;
    }

    if (isCallExpression(expr)) {
      if (!options.allowCallExpression) {
        throw new Error('В данном контексте вызовы функций запрещены');
      }

      for (const arg of expr.arguments ?? []) walk(arg);

      const argumentRef = popOperand();

      let calleeName = 'unknown';
      if (isIdentifier(expr.callee)) {
        calleeName = expr.callee.name;
      }

      const x = argumentRef.x + xGap;
      const y = argumentRef.y;

      const callNode = createOperatorNode('input', `CALL(${calleeName})`, { x, y });
      maxX = Math.max(maxX, x);

      addEdge({ source: argumentRef.id, target: callNode.id });
      stack.push(callNode);
    }
  };

  walk(ast);

  const root = stack[stack.length - 1];

  return { root, maxX };
};
