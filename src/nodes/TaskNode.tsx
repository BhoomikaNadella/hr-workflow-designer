import { Handle, Position } from "reactflow";

export default function TaskNode({ data }: any) {
  return (
    <div style={{
      padding: 12,
      borderRadius: 12,
      background: "white",
      border: "1px solid #6366f1",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      minWidth: 160,
    }}>
      <Handle type="target" position={Position.Top} />

      <strong>🧾 Task</strong>
      <div>{data.title}</div>

      {data.assignee && (
        <div style={{ fontSize: 11, color: "#6b7280" }}>
          👤 {data.assignee}
        </div>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}