import type { CSSProperties } from 'react';

export type CssVars<K extends string> = CSSProperties & Partial<Record<K, string>>;

export const withCssVars = <K extends string>(vars: Partial<Record<K, string>>) => vars as CssVars<K>;
