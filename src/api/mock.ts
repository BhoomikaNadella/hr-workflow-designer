export const getAutomations = async () => {
  return [
    { id: "send_email", label: "Send Email", params: ["to", "subject"] },
    { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
  ];
};

export const simulateWorkflow = async ({ nodes, edges }: any) => {
  const nodeMap: any = {};
  nodes.forEach((n: any) => (nodeMap[n.id] = n));

  const adjacency: any = {};
  edges.forEach((e: any) => {
    if (!adjacency[e.source]) adjacency[e.source] = [];
    adjacency[e.source].push(e.target);
  });

  const start = nodes.find((n: any) => n.type === "start");
  if (!start) return { steps: ["No start node"] };

  const visited = new Set();
  const steps: string[] = [];
  let current = start.id;

  while (current) {
    if (visited.has(current)) {
      steps.push("Cycle detected!");
      break;
    }

    visited.add(current);
    const node = nodeMap[current];

    steps.push(`Executed ${node.type}: ${node.data.title}`);

    const next = adjacency[current];
    current = next && next.length > 0 ? next[0] : null;
  }

  return { steps };
};