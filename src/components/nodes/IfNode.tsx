import { Handle, Position } from '@xyflow/react';
import styles from './IfNode.module.css';

export const IfNode = () => {
  return (
    <div className={styles.node}>
      <div className={styles.title}>IF</div>

      <Handle type="target" position={Position.Left} id="condition" className={styles.inCondition} />
      <Handle type="source" position={Position.Right} id="true" className={styles.outTrue} />
      <Handle type="source" position={Position.Right} id="false" className={styles.outFalse} />
    </div>
  );
};
