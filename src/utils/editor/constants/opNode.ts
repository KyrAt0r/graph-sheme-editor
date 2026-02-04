import type { OperatorType } from '../../../shared/types/operatorType.ts';

export const OP_NODE: Record<string, { type: OperatorType; label: string }> = {
  '&&': { type: 'and', label: 'AND' },
  '||': { type: 'or', label: 'OR' },
};
