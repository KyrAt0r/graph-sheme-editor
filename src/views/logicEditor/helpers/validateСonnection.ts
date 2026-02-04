import type { LogicNode } from '@shared/types';
import type { Connection, Edge } from '@xyflow/react';
import { HANDLE } from '@utils/editor/constants';

export type ConnectionValidationResult = { ok: true } | { ok: false; message: string };

export const validateConnection = (
  connection: Connection,
  nodes: LogicNode[],
  edges: Edge[],
): ConnectionValidationResult => {
  const { source, target, sourceHandle, targetHandle } = connection;

  if (!source || !target) {
    return { ok: false, message: 'Нельзя создать соединение: не указан source/target.' };
  }

  if (source === target) {
    return { ok: false, message: 'Нельзя соединить узел сам с собой.' };
  }

  const outgoingOnHandle = edges.filter(
    (e) => e.source === source && (e.sourceHandle ?? null) === (sourceHandle ?? null),
  ).length;

  if (outgoingOnHandle >= 1) {
    return {
      ok: false,
      message: `У выхода "${sourceHandle ?? 'default'}" уже есть соединение.`,
    };
  }

  const incomingOnHandle = edges.filter(
    (e) => e.target === target && (e.targetHandle ?? null) === (targetHandle ?? null),
  ).length;

  if (incomingOnHandle >= 1) {
    return {
      ok: false,
      message: `Во вход "${targetHandle ?? 'default'}" уже подключено соединение.`,
    };
  }

  const nodeById = new Map(nodes.map((n) => [n.id, n]));

  const sourceNode = nodeById.get(source);
  const targetNode = nodeById.get(target);

  if (!sourceNode || !targetNode) {
    return { ok: false, message: 'Нельзя создать соединение: узел не найден.' };
  }

  const sourceType = sourceNode.type;
  const targetType = targetNode.type;

  if (targetType === 'elsif' && targetHandle === HANDLE.ELSE) {
    const ok = sourceType === 'if' && sourceHandle === HANDLE.FALSE;
    if (!ok) {
      return {
        ok: false,
        message: `ELSIF: вход "${HANDLE.ELSE}" можно подключать только от IF (из выхода "${HANDLE.FALSE}").`,
      };
    }
  }

  return { ok: true };
};
