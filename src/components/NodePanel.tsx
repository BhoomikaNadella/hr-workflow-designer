import { useEffect, useState } from "react";
import { getAutomations } from "../api/mock";

export default function NodePanel({ node, updateNode }: any) {
  const [actions, setActions] = useState<any[]>([]);

  useEffect(() => {
    getAutomations().then(setActions);
  }, []);

  if (!node) return <div style={{ width: 250, padding: 10 }}>Select node</div>;

  const input = {
    width: "100%",
    padding: "6px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  };

  const data = node.data || {};
  const selected = actions.find(a => a.id === data.action);

  return (
    <div style={{ width: 260, padding: 10 }}>
      <h3>Edit {node.type}</h3>

      <input style={input} value={data.title || ""}
        onChange={(e) => updateNode("title", e.target.value)} />

      {node.type === "task" && (
        <>
          <input style={input} placeholder="Description"
            value={data.description || ""}
            onChange={(e) => updateNode("description", e.target.value)} />

          <input style={input} placeholder="Assignee"
            value={data.assignee || ""}
            onChange={(e) => updateNode("assignee", e.target.value)} />

          <input style={input} placeholder="Due Date"
            value={data.dueDate || ""}
            onChange={(e) => updateNode("dueDate", e.target.value)} />
        </>
      )}

      {node.type === "approval" && (
        <>
          <input style={input} placeholder="Role"
            value={data.role || ""}
            onChange={(e) => updateNode("role", e.target.value)} />

          <input style={input} type="number"
            value={data.threshold || ""}
            onChange={(e) => updateNode("threshold", e.target.value)} />
        </>
      )}

      {node.type === "automated" && (
        <>
          <select style={input}
            value={data.action || ""}
            onChange={(e) => updateNode("action", e.target.value)}
          >
            <option value="">Select Action</option>
            {actions.map(a => (
              <option key={a.id} value={a.id}>{a.label}</option>
            ))}
          </select>

          {selected?.params.map((p: string) => (
            <input key={p} style={input}
              placeholder={p}
              value={data[p] || ""}
              onChange={(e) => updateNode(p, e.target.value)} />
          ))}
        </>
      )}
    </div>
  );
}