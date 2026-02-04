import { Handle, Position } from '@xyflow/react';
import styles from './NotNode.module.css';

export const NotNode = () => {
  return (
    <div className={styles.node}>
      <div className={styles.title}>NOT</div>

      <Handle type="target" position={Position.Left} className={styles.in} />
      <Handle type="source" position={Position.Right} className={styles.out} />
    </div>
  );
};
