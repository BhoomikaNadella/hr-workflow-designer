import { Handle, Position } from "reactflow";

export default function EndNode({ data }: any) {
  return (
    <div style={{
      padding: 12,
      borderRadius: 12,
      background: "#fef2f2",
      border: "1px solid #ef4444",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      minWidth: 150,
    }}>
      <Handle type="target" position={Position.Top} />

      <strong>🏁 End</strong>
      <div>{data.title}</div>
    </div>
  );
}