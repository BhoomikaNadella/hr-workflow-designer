import { Handle, Position } from "reactflow";

export default function ApprovalNode({ data }: any) {
  return (
    <div style={{
      padding: 12,
      borderRadius: 12,
      background: "#ecfdf5",
      border: "1px solid #22c55e",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      minWidth: 160,
    }}>
      <Handle type="target" position={Position.Top} />

      <strong>✅ Approval</strong>
      <div>{data.title}</div>

      {data.role && (
        <div style={{ fontSize: 11, color: "#6b7280" }}>
          Role: {data.role}
        </div>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}