import type { BinOp, OperatorType } from '@shared/types';

export const isBinOpType = (t: OperatorType): t is BinOp => t === 'and' || t === 'or';
