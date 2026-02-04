import type { OperatorType } from '@shared/types';
import type { ChangeEvent } from 'react';

import { withCssVars } from '@shared/ui';

import styles from './Toolbar.module.css';

type ToolbarProps = {
  onAddNode: (type: OperatorType) => void;
  onCreateSheme: (expression: string) => void;
  onCreateExpression: () => void;
  expression: string;
  onChangeExpression: (expression: string) => void;
};

type ToolbarButton = { type: OperatorType; label: string; color: string };

const BUTTONS: ToolbarButton[] = [
  { type: 'if', label: 'IF', color: 'var(--color-op-if)' },
  { type: 'elsif', label: 'ELSIF', color: 'var(--color-op-if)' },
  { type: 'and', label: 'AND', color: 'var(--color-op-logic)' },
  { type: 'or', label: 'OR', color: 'var(--color-op-or)' },
  { type: 'not', label: 'NOT', color: 'var(--color-op-not)' },
  { type: 'input', label: 'INPUT', color: 'var(--color-op-input)' },
];

export function Toolbar({
  onAddNode,
  onCreateSheme,
  onCreateExpression,
  expression,
  onChangeExpression,
}: ToolbarProps) {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>): void => {
    onChangeExpression(e.target.value);
  };

  const handleCreateSheme = (): void => {
    onCreateSheme(expression);
  };

  return (
    <aside className={styles.toolbar}>
      <div className={styles.section}>
        <div className={styles.title}>Узлы</div>

        <div className={styles.buttons}>
          {BUTTONS.map(({ type, label, color }) => (
            <button
              key={type}
              type="button"
              className={styles.nodeButton}
              style={withCssVars<'--btn-color'>({ '--btn-color': color })}
              onClick={() => onAddNode(type)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.title}>Выражение</div>

        <textarea
          value={expression}
          onChange={handleChange}
          placeholder="Например: if((A&&B)||!C)elsif(D&&(E||F))"
          rows={4}
          className={styles.textarea}
        />

        <div className={styles.actions}>
          <button type="button" className={styles.primaryButton} onClick={handleCreateSheme}>
            Схема из выражения
          </button>

          <button type="button" className={styles.secondaryButton} onClick={onCreateExpression}>
            Выражение из схемы
          </button>
        </div>
      </div>
    </aside>
  );
}
