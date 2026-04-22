import { useState } from "react";
import { simulateWorkflow } from "../api/mock";

export default function SimulationPanel({ nodes, edges, validate }: any) {
  const [logs, setLogs] = useState<string[]>([]);

  const run = async () => {
    if (!validate()) return;
    const res = await simulateWorkflow({ nodes, edges });
    setLogs(res.steps);
  };

  return (
    <div style={{
      position: "absolute",
      bottom: 20,
      right: 20,
      background: "#1f2937",
      color: "white",
      padding: 15,
      borderRadius: 12,
      width: 260,
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
    }}>
      <button
        onClick={run}
        style={{
          width: "100%",
          padding: 8,
          background: "#2563eb",
          border: "none",
          borderRadius: 6,
          color: "white",
        }}
      >
        ▶ Run Workflow
      </button>

      <div style={{ marginTop: 10 }}>
        {logs.map((l, i) => (
          <div key={i}>• {l}</div>
        ))}
      </div>
    </div>
  );
}