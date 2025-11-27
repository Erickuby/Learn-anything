import React, { useCallback, useEffect, useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Edge,
  Node,
  ConnectionLineType,
  SelectionMode
} from 'reactflow';
// import 'reactflow/dist/style.css'; // Removed: Imported in index.html to avoid ESM errors
import dagre from 'dagre';
import { useStore } from '../store';
import CustomNode from './CustomNode';
import { Topic } from '../types';

// Constants for layout
const NODE_WIDTH = 220;
const NODE_HEIGHT = 100;

// Layout calculation helper
const getLayoutedElements = (nodes: Node[], edges: Edge[]) => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  dagreGraph.setGraph({ rankdir: 'TB', nodesep: 80, ranksep: 120 }); // Top to Bottom

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  nodes.forEach((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    // Ensure position exists (defensive coding)
    if (nodeWithPosition) {
      node.position = {
        x: nodeWithPosition.x - NODE_WIDTH / 2,
        y: nodeWithPosition.y - NODE_HEIGHT / 2,
      };
    } else {
      node.position = { x: 0, y: 0 };
    }
  });

  return { nodes, edges };
};

const GraphView: React.FC = () => {
  const { topics, selectTopic, selectedTopicId } = useStore();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Register custom node type
  const nodeTypes = useMemo(() => ({ custom: CustomNode }), []);

  // Transform store topics into React Flow Nodes/Edges
  useEffect(() => {
    if (topics.length === 0) return;

    const initialNodes: Node[] = topics.map((t) => ({
      id: t.id,
      type: 'custom',
      data: t, // Pass full topic object to node
      position: { x: 0, y: 0 }, // Initial, will be calculated by dagre
    }));

    const initialEdges: Edge[] = [];
    topics.forEach((t) => {
      if (t.parentId) {
        initialEdges.push({
          id: `e-${t.parentId}-${t.id}`,
          source: t.parentId,
          target: t.id,
          type: 'smoothstep', // nice curved lines
          animated: true,
          style: { stroke: '#64748b', strokeWidth: 2 },
        });
      }
    });

    try {
      const layouted = getLayoutedElements(initialNodes, initialEdges);
      setNodes(layouted.nodes);
      setEdges(layouted.edges);
    } catch (e) {
      console.error("Layout calculation failed", e);
      // Fallback to basic positioning
      setNodes(initialNodes.map((n, i) => ({ ...n, position: { x: i * 100, y: i * 50 } })));
      setEdges(initialEdges);
    }
  }, [topics, setNodes, setEdges]);

  // Handle Node Click
  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    selectTopic(node.id);
  }, [selectTopic]);

  // Handle Pane Click (Deselect)
  const onPaneClick = useCallback(() => {
    selectTopic(null);
  }, [selectTopic]);

  // Sync selection from store to React Flow selection state
  useEffect(() => {
    setNodes((nds) =>
      nds.map((node) => ({
        ...node,
        selected: node.id === selectedTopicId,
      }))
    );
  }, [selectedTopicId, setNodes]);

  return (
    <div className="w-full h-full bg-slate-950">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        connectionLineType={ConnectionLineType.SmoothStep}
        fitView
        className="bg-background"
        minZoom={0.1}
        maxZoom={4}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: true,
          style: { stroke: '#333', strokeWidth: 2 },
        }}
        selectionMode={SelectionMode.Partial}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#222" gap={20} size={1} />
        <Controls className="!bg-surface !border-white/10 !fill-textMuted [&>button]:!border-b-white/5 hover:[&>button]:!bg-white/5" />
        <MiniMap
          nodeColor={(n) => {
            if (n.data.category === 'technology') return '#3b82f6';
            if (n.data.category === 'science') return '#22c55e';
            if (n.data.category === 'design') return '#a855f7';
            return '#cbd5e1';
          }}
          className="!bg-slate-900 !border-slate-800"
          maskColor="rgba(15, 23, 42, 0.6)"
        />
      </ReactFlow>
    </div>
  );
};

export default GraphView;