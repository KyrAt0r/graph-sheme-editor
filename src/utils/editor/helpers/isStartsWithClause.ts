export const isStartsWithClause = (normalizedExpression: string): boolean =>
  normalizedExpression.startsWith('if(') || normalizedExpression.startsWith('elsif(');
