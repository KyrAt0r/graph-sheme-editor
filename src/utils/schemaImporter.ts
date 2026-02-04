import type { SchemaExport } from '@shared/types';

const isObject = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object';

export const importSchema = (jsonString: string): SchemaExport => {
  let parsed: unknown;

  try {
    parsed = JSON.parse(jsonString);
  } catch {
    throw new Error('Ошибка импорта: файл не является корректным JSON.');
  }

  if (!isObject(parsed)) {
    throw new Error('Ошибка импорта: некорректный формат схемы.');
  }

  const { nodes, edges, version, viewport } = parsed;

  if (!Array.isArray(nodes)) {
    throw new TypeError('Ошибка импорта: поле "nodes" отсутствует или имеет неверный формат.');
  }

  if (!Array.isArray(edges)) {
    throw new TypeError('Ошибка импорта: поле "edges" отсутствует или имеет неверный формат.');
  }

  if (version != null && typeof version !== 'string') {
    throw new Error('Ошибка импорта: поле "version" должно быть строкой.');
  }

  if (viewport != null && !isObject(viewport)) {
    throw new Error('Ошибка импорта: поле "viewport" имеет неверный формат.');
  }

  return parsed as SchemaExport;
};
