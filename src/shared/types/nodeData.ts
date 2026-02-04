import type { OperatorType } from './operatorType.ts';

export type NodeData = {
  label: string;
  operator: OperatorType;
  expression?: string;
};
