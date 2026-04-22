export default function Sidebar({ addNode }: any) {
  const btn = {
    width: "100%",
    padding: 8,
    marginBottom: 10,
    background: "#1f2937",
    color: "white",
    borderRadius: 6,
  };

  return (
    <div style={{ width: 220, padding: 10, background: "#111827", color: "white" }}>
      <button style={btn} onClick={() => addNode("start")}>Start</button>
      <button style={btn} onClick={() => addNode("end")}>End</button>
      <button style={btn} onClick={() => addNode("task")}>Task</button>
      <button style={btn} onClick={() => addNode("approval")}>Approval</button>
      <button style={btn} onClick={() => addNode("automated")}>Automated</button>
    </div>
  );
}