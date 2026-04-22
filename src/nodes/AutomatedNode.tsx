import { Handle, Position } from "reactflow";

export default function AutomatedNode({ data }: any) {
  return (
    <div style={{
      padding: 10,
      border: "2px solid #8b5cf6",
      borderRadius: 10,
      background: "#f5f3ff",
      minWidth: 150,
    }}>
      <Handle type="target" position={Position.Top} />

      <strong>⚙ Automated</strong>
      <div>{data.title}</div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}