import { Handle, Position } from "reactflow";

export default function StartNode({ data }: any) {
  return (
    <div style={{
      padding: 10,
      border: "2px solid #f59e0b",
      borderRadius: 10,
      background: "#fff7ed",
      minWidth: 150,
    }}>
      <strong>🚀 Start</strong>
      <div>{data.title}</div>

      {/* ONLY output */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}