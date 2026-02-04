import type { OperatorType } from '@shared/types';

export const CLAUSE_PREFIX: Record<OperatorType, string> = {
  if: 'if',
  elsif: 'elsif',
  else: 'else',
  and: '',
  or: '',
  not: '',
  input: '',
};
