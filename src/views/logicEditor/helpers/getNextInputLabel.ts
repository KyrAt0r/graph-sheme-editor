import type { LogicNode } from '@shared/types';
import { fromExcelLabel } from '@views/logicEditor/helpers/fromExcelLabel';
import { toExcelLabel } from '@views/logicEditor/helpers/toExcelLabel';

const isInputNode = (n: LogicNode) => n.type === 'input';

export const getNextInputLabel = (nodes: LogicNode[]): string => {
  let max = 0;

  for (const node of nodes) {
    if (!isInputNode(node)) continue;

    const label = (node.data?.label ?? '').toString();
    const asNum = fromExcelLabel(label);
    if (asNum > max) max = asNum;
  }

  return toExcelLabel(max + 1);
};
