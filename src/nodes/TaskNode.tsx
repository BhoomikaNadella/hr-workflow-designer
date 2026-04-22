import { Handle, Position } from "reactflow";

export default function TaskNode({ data }: any) {
  return (
    <div style={{ padding: 10, border: "2px solid blue", borderRadius: 10 }}>
      <Handle type="target" position={Position.Top} />

      <strong>Task</strong>
      <div>{data.title}</div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}