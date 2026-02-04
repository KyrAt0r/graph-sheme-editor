import type { Expression, Identifier } from 'jsep';

export const isIdentifier = (e: Expression): e is Identifier => e.type === 'Identifier';
