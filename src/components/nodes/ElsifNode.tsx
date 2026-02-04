import { Handle, Position } from '@xyflow/react';
import styles from './ElsifNode.module.css';

export const ElsifNode = () => {
  return (
    <div className={styles.node}>
      <div className={styles.title}>ELSIF</div>

      <Handle type="target" position={Position.Left} id="else" className={styles.inElse} />
      <Handle type="target" position={Position.Left} id="condition" className={styles.inCondition} />
      <Handle type="source" position={Position.Right} id="true" className={styles.outTrue} />
      <Handle type="source" position={Position.Right} id="false" className={styles.outFalse} />
    </div>
  );
};
