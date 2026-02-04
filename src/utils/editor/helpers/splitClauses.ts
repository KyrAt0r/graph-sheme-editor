import type { Clause, ClauseKind } from '@shared/types';

export function splitClauses(expression: string): Clause[] {
  const clauses: Clause[] = [];
  const keywords: ClauseKind[] = ['if', 'elsif', 'else'];

  let i = 0;
  while (i < expression.length) {
    let matched: ClauseKind | null = null;
    for (const kw of keywords) {
      if (expression.startsWith(kw, i)) {
        matched = kw;
        break;
      }
    }
    if (!matched) break;

    const kind = matched;
    const start = i;
    i += kind.length;

    if (expression[i] !== '(') {
      clauses.push({ kind, raw: expression.slice(start, i), condition: undefined });
      continue;
    }

    let depth = 1;
    i++;
    const condStart = i;

    while (i < expression.length && depth > 0) {
      const ch = expression[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      i++;
    }

    const condition = expression.slice(condStart, i - 1);
    const raw = expression.slice(start, i);

    clauses.push({ kind, raw, condition });
  }

  return clauses;
}
