import type { ClauseKind } from './clauseKind';

export type Clause = {
  kind: ClauseKind;
  raw: string;
  condition?: string;
};
