import type { OperatorType } from '@shared/types';

export const isBinaryOperator = (operator: OperatorType): boolean => operator === 'and' || operator === 'or';
