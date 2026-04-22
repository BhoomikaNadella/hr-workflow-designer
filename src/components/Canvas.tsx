import { useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

import TaskNode from "../nodes/TaskNode";
import ApprovalNode from "../nodes/ApprovalNode";
import StartNode from "../nodes/StartNode";
import EndNode from "../nodes/EndNode";
import AutomatedNode from "../nodes/AutomatedNode";

import Sidebar from "./Sidebar";
import NodePanel from "./NodePanel";
import SimulationPanel from "./SimulationPanel";

const nodeTypes = {
  task: TaskNode,
  approval: ApprovalNode,
  start: StartNode,
  end: EndNode,
  automated: AutomatedNode,
};

const initialNodes = [
  {
    id: "start-1",
    position: { x: 300, y: 50 },
    data: { title: "Start Workflow" },
    type: "start",
  },
];

export default function Canvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  const onConnect = (params: any) =>
    setEdges((eds) => addEdge(params, eds));

  const addNode = (type: string) => {
    if (type === "start" && nodes.some((n) => n.type === "start")) {
      alert("Only one Start node allowed");
      return;
    }

    const newNode = {
      id: Date.now().toString(),
      type,
      position: {
        x: Math.random() * 400 + 100,
        y: Math.random() * 400 + 100,
      },
      data: { title: `${type} node` },
    };

    setNodes((nds) => [...nds, newNode]);
  };

  const updateNode = (field: string, value: any) => {
    if (!selectedNode) return;

    setNodes((nds) =>
      nds.map((n) =>
        n.id === selectedNode.id
          ? { ...n, data: { ...n.data, [field]: value } }
          : n
      )
    );

    setSelectedNode((prev: any) => ({
      ...prev,
      data: { ...prev.data, [field]: value },
    }));
  };

  const validate = () => {
    if (!nodes.some((n) => n.type === "start")) {
      alert("Missing Start");
      return false;
    }

    if (!nodes.some((n) => n.type === "end")) {
      alert("Missing End");
      return false;
    }

    if (edges.length === 0) {
      alert("No connections");
      return false;
    }

    return true;
  };

  const onNodesDelete = (deleted: any) => {
    setNodes((nds) => nds.filter(n => !deleted.find((d: any) => d.id === n.id)));
  };

  const onEdgesDelete = (deleted: any) => {
    setEdges((eds) => eds.filter(e => !deleted.find((d: any) => d.id === e.id)));
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar addNode={addNode} />

      <div style={{ width: "100%", height: "100vh" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(_, node) => setSelectedNode(node)}
          onNodesDelete={onNodesDelete}
          onEdgesDelete={onEdgesDelete}
          fitView
        >
          <MiniMap />
          <Background />
          <Controls />
        </ReactFlow>
      </div>

      <NodePanel node={selectedNode} updateNode={updateNode} />

      <SimulationPanel
        nodes={nodes}
        edges={edges}
        validate={validate}
      />
    </div>
  );
}