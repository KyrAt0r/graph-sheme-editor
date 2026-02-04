import { Handle, Position } from '@xyflow/react';
import styles from './AndNode.module.css';

export const AndNode = () => {
  return (
    <div className={styles.node}>
      <div className={styles.title}>AND</div>

      <Handle type="target" position={Position.Left} id="in1" className={styles.in1} />
      <Handle type="target" position={Position.Left} id="in2" className={styles.in2} />

      <Handle type="source" position={Position.Right} className={styles.out} />
    </div>
  );
};
