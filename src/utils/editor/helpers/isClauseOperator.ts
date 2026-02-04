import type { OperatorType } from '@shared/types';

export const isClauseOperator = (operator: OperatorType): boolean =>
  operator === 'if' || operator === 'elsif' || operator === 'else';
