import { Handle, Position } from '@xyflow/react';

import styles from './OrNode.module.css';

export const OrNode = () => {
  return (
    <div className={styles.node}>
      <div className={styles.title}>OR</div>

      <Handle type="target" position={Position.Left} id="in1" className={styles.in1} />
      <Handle type="target" position={Position.Left} id="in2" className={styles.in2} />

      <Handle type="source" position={Position.Right} className={styles.out} />
    </div>
  );
};
