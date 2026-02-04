import type { NodeData } from '@shared/types';
import type { NodeProps } from '@xyflow/react';
import { Handle, Position } from '@xyflow/react';

import styles from './InNode.module.css';

type InputNodeData = NodeData & {
  onChangeLabel?: (nodeId: string, next: string) => void;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value != null && typeof value === 'object';

const isInputNodeData = (value: unknown): value is InputNodeData => {
  if (!isRecord(value)) return false;

  const label = value.label;
  const operator = value.operator;
  const expression = value.expression;
  const onChangeLabel = value.onChangeLabel;

  if (typeof label !== 'string') return false;
  if (typeof operator !== 'string') return false;

  if (expression != null && typeof expression !== 'string') return false;
  if (onChangeLabel != null && typeof onChangeLabel !== 'function') return false;

  return true;
};

const EMPTY_DATA: InputNodeData = {
  label: '',
  operator: 'input',
  expression: '',
  onChangeLabel: undefined,
};

export const InNode = (props: NodeProps) => {
  const { id, data } = props;

  const safeData: InputNodeData = isInputNodeData(data) ? data : EMPTY_DATA;

  return (
    <div className={styles.node}>
      <input
        className={styles.input}
        value={safeData.label}
        onChange={(e) => safeData.onChangeLabel?.(id, e.target.value)}
      />

      <Handle type="source" position={Position.Right} className={styles.out} />
    </div>
  );
};
