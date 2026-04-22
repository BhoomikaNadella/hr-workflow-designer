export default function Sidebar({ addNode }: any) {
  const btn = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #374151",
    background: "#1f2937",
    color: "white",
    cursor: "pointer",
  };

  const section = {
    fontSize: "12px",
    color: "#9ca3af",
    margin: "15px 0 5px",
  };

  return (
    <div style={{
      width: 230,
      padding: 15,
      background: "#111827",
      color: "white",
      height: "100vh",
    }}>
      <h3>🧩 Workflow</h3>

      <div style={section}>Core</div>
      <button style={btn} onClick={() => addNode("start")}>🚀 Start</button>
      <button style={btn} onClick={() => addNode("end")}>🏁 End</button>

      <div style={section}>Steps</div>
      <button style={btn} onClick={() => addNode("task")}>🧾 Task</button>
      <button style={btn} onClick={() => addNode("approval")}>✅ Approval</button>
      <button style={btn} onClick={() => addNode("automated")}>⚙ Automated</button>
    </div>
  );
}