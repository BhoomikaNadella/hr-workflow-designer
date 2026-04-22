import { Handle, Position } from "reactflow";

export default function EndNode({ data }: any) {
  return (
    <div style={{
      padding: 10,
      border: "2px solid #ef4444",
      borderRadius: 10,
      background: "#fef2f2",
      minWidth: 150,
    }}>
      {/* ONLY input */}
      <Handle type="target" position={Position.Top} />

      <strong>🏁 End</strong>
      <div>{data.title}</div>
    </div>
  );
}