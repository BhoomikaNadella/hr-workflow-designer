import { Handle, Position } from "reactflow";

export default function AutomatedNode({ data }: any) {
  return (
    <div style={{
      padding: 12,
      borderRadius: 12,
      background: "#f5f3ff",
      border: "1px solid #8b5cf6",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      minWidth: 160,
    }}>
      <Handle type="target" position={Position.Top} />

      <strong>⚙ Automated</strong>
      <div>{data.title}</div>

      {data.action && (
        <div style={{ fontSize: 11, color: "#6b7280" }}>
          {data.action}
        </div>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}