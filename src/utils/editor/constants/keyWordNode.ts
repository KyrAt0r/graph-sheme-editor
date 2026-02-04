import type { OperatorType } from '../../../shared/types/operatorType.ts';

export const KEYWORD_NODE: Record<string, { type: OperatorType; label: string }> = {
  if: { type: 'if', label: 'IF' },
  elsif: { type: 'elsif', label: 'ELSIF' },
};
