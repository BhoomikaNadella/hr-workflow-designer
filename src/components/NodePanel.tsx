import { useEffect, useState } from "react";
import { getAutomations } from "../api/mock";

export default function NodePanel({ node, updateNode }: any) {
  const [actions, setActions] = useState<any[]>([]);

  useEffect(() => {
    getAutomations().then(setActions);
  }, []);

  if (!node) return <div style={{ width: 250 }}>Select node</div>;

  const data = node.data || {};
  const selected = actions.find(a => a.id === data.action);

  return (
    <div style={{ width: 250 }}>
      <h3>Edit {node.type}</h3>

      <input
        value={data.title || ""}
        onChange={(e) => updateNode("title", e.target.value)}
      />

      {node.type === "task" && (
        <>
          <input placeholder="desc"
            value={data.description || ""}
            onChange={(e) => updateNode("description", e.target.value)} />

          <input placeholder="assignee"
            value={data.assignee || ""}
            onChange={(e) => updateNode("assignee", e.target.value)} />

          <input placeholder="due"
            value={data.dueDate || ""}
            onChange={(e) => updateNode("dueDate", e.target.value)} />
        </>
      )}

      {node.type === "approval" && (
        <>
          <input placeholder="role"
            value={data.role || ""}
            onChange={(e) => updateNode("role", e.target.value)} />

          <input type="number"
            value={data.threshold || ""}
            onChange={(e) => updateNode("threshold", e.target.value)} />
        </>
      )}

      {node.type === "automated" && (
        <>
          <select
            value={data.action || ""}
            onChange={(e) => updateNode("action", e.target.value)}
          >
            <option value="">Select</option>
            {actions.map(a => (
              <option key={a.id} value={a.id}>{a.label}</option>
            ))}
          </select>

          {selected?.params.map((p: string) => (
            <input
              key={p}
              placeholder={p}
              value={data[p] || ""}
              onChange={(e) => updateNode(p, e.target.value)}
            />
          ))}
        </>
      )}
    </div>
  );
}