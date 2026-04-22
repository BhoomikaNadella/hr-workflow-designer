import { Handle, Position } from "reactflow";

export default function StartNode({ data }: any) {
  return (
    <div style={{
      padding: 12,
      borderRadius: 12,
      background: "#ecfdf5",
      border: "1px solid #10b981",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      minWidth: 150,
    }}>
      <strong>🚀 Start</strong>
      <div>{data.title}</div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}