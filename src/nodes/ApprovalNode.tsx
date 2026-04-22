import { Handle, Position } from "reactflow";

export default function ApprovalNode({ data }: any) {
  return (
    <div style={{
      padding: 10,
      border: "2px solid #22c55e",
      borderRadius: 10,
      background: "white",
      minWidth: 150,
    }}>
      <Handle type="target" position={Position.Top} />

      <strong>✅ Approval</strong>
      <div>{data.title}</div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}