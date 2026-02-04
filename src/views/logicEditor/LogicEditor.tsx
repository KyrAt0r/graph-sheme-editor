import type { LogicNode, OperatorType } from '@shared/types';
import type { Edge, IsValidConnection, OnConnect, ReactFlowInstance } from '@xyflow/react';
import type { CSSProperties } from 'react';
import ExportImportPanel from '@components/ExportImportPanel';

import { nodeTypes } from '@components/nodes';

import { Toolbar } from '@components/Toolbar';
import { createExpression, createSheme, withStyledEdge } from '@utils/editor';
import { exportSchema, importSchema } from '@utils/index';
import {
  addEdge,
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from '@xyflow/react';

import { useCallback, useMemo, useState } from 'react';

import { toast } from 'sonner';

import { getNextInputLabel } from './helpers/getNextInputLabel';
import { toConnection } from './helpers/toConnection';
import { validateConnection } from './helpers/validateСonnection';
import '@xyflow/react/dist/style.css';

const containerStyle: CSSProperties = {
  width: '100vw',
  height: '100vh',
  position: 'relative',
};

const makeNodeId = (type: OperatorType): string => `${type}-${Date.now()}`;

export const LogicEditor = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState<LogicNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [rfInstance, setRfInstance] = useState<ReactFlowInstance<LogicNode> | null>(null);
  const [expression, setExpression] = useState<string>('');

  const isValidConnection: IsValidConnection<Edge> = useCallback(
    (value) => {
      const connection = toConnection(value);
      return validateConnection(connection, nodes, edges).ok;
    },
    [nodes, edges],
  );

  const onConnect: OnConnect = useCallback(
    (connection) => {
      const result = validateConnection(
        {
          ...connection,
          sourceHandle: connection.sourceHandle ?? null,
          targetHandle: connection.targetHandle ?? null,
        },
        nodes,
        edges,
      );

      if (!result.ok) {
        toast.error(result.message);
        return;
      }

      setEdges((prev) =>
        addEdge(
          withStyledEdge({
            ...connection,
          } as Edge),
          prev,
        ),
      );
    },
    [nodes, edges],
  );

  const onAddNode = useCallback(
    (type: OperatorType): void => {
      setNodes((prevNodes) => {
        const isInput = type === 'input';
        const inputLabel = isInput ? getNextInputLabel(prevNodes) : type.toUpperCase();

        const newNode: LogicNode = {
          id: makeNodeId(type),
          type,
          position: {
            x: (Math.random() - 0.5) * 400,
            y: (Math.random() - 0.5) * 400,
          },
          data: {
            label: inputLabel,
            expression: isInput ? inputLabel : '',
            operator: type,
          },
        };

        return [...prevNodes, newNode];
      });
    },
    [setNodes],
  );

  const onChangeInputLabel = useCallback(
    (nodeId: string, nextLabel: string) => {
      setNodes((prevNodes) =>
        prevNodes.map((node) => {
          if (node.id !== nodeId) return node;

          const cleanLabel = nextLabel;

          return {
            ...node,
            data: {
              ...node.data,
              label: cleanLabel,
              expression: cleanLabel,
            },
          };
        }),
      );
    },
    [setNodes],
  );

  const nodesWithCallbacks = useMemo(() => {
    return nodes.map((node) => {
      if (node.type !== 'input') return node;

      return {
        ...node,
        data: {
          ...node.data,
          onChangeLabel: onChangeInputLabel,
        },
      };
    });
  }, [nodes, onChangeInputLabel]);

  const onExport = useCallback((): void => {
    if (!rfInstance) {
      toast.error('Экспорт недоступен: React Flow ещё не инициализирован.');
      return;
    }

    try {
      const json = exportSchema(rfInstance);

      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = `logic-schema-${Date.now()}.json`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);

      toast.success('Схема экспортирована.');
    } catch (error) {
      console.error(error);
      toast.error('Ошибка экспорта схемы.');
    }
  }, [rfInstance]);

  const onImport = useCallback(
    (file: File): void => {
      const reader = new FileReader();

      reader.onload = async (event: ProgressEvent<FileReader>): Promise<void> => {
        try {
          const result = event.target?.result;
          if (typeof result !== 'string') {
            toast.error('Ошибка импорта: некорректный формат файла.');
            return;
          }

          const schema = importSchema(result);

          setNodes(schema.nodes ?? []);
          setEdges(schema.edges ?? []);

          if (schema.viewport && rfInstance) {
            await rfInstance.setViewport(schema.viewport);
          }

          toast.success('Схема импортирована.');
        } catch (error) {
          console.error(error);
          toast.error('Ошибка импорта схемы.');
        }
      };

      reader.onerror = (): void => {
        toast.error('Ошибка чтения файла.');
      };

      reader.readAsText(file);
    },
    [rfInstance, setNodes, setEdges],
  );

  const onCreateExpression = useCallback(() => {
    try {
      const expr = createExpression(nodes, edges);
      setExpression(expr);
      if (expr === '') {
        toast.error('Схема пуста');
      } else {
        toast.success('Выражение сформировано.');
      }
    } catch (error) {
      console.error(error);
      toast.error('Не удалось сформировать выражение: проверьте схему.');
    }
  }, [nodes, edges]);

  const onCreateSheme = useCallback(
    (nextExpression: string) => {
      if (nextExpression === '') {
        toast.error('Выражение пустое');
      } else {
        try {
          const { nodes: nextNodes, edges: nextEdges } = createSheme(nextExpression);
          setNodes(nextNodes);
          setEdges(nextEdges);
          toast.success('Схема построена.');
        } catch (error) {
          console.error(error);
          toast.error('Не удалось построить схему: проверьте выражение.');
        }
      }
    },
    [setNodes, setEdges],
  );

  return (
    <div style={containerStyle}>
      <Toolbar
        onAddNode={onAddNode}
        onCreateSheme={onCreateSheme}
        onCreateExpression={onCreateExpression}
        expression={expression}
        onChangeExpression={setExpression}
      />

      <ExportImportPanel onExport={onExport} onImport={onImport} />

      <ReactFlow
        nodes={nodesWithCallbacks}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        isValidConnection={isValidConnection}
        onInit={setRfInstance}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Controls />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
    </div>
  );
};
