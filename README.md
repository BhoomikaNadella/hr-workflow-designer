# HR Workflow Designer (React + React Flow)

## 🚀 Overview

This project is a prototype of an HR Workflow Designer that allows users to visually create and simulate workflows such as onboarding, approvals, and automated actions.

It provides a drag-and-drop interface where nodes represent workflow steps and edges represent execution flow.

---

## ✨ Features

* Drag and drop workflow builder
* Multiple node types:

  * Start Node
  * Task Node
  * Approval Node
  * Automated Node
  * End Node
* Connect nodes to define workflow logic
* Dynamic configuration panel for each node
* Mock API integration for automated actions
* Workflow simulation panel with execution logs
* Basic validation (Start node, End node, connections)
* Delete nodes and edges

---

## 🏗️ Architecture

The project is structured into modular layers:

### Components

* `Canvas.tsx` → Main workflow builder
* `Sidebar.tsx` → Node creation panel
* `NodePanel.tsx` → Node configuration form
* `SimulationPanel.tsx` → Execution simulator

### Nodes

Each node is a reusable component:

* StartNode
* TaskNode
* ApprovalNode
* AutomatedNode
* EndNode

### API Layer

* `mock.ts`

  * `GET /automations` → returns available actions
  * `POST /simulate` → simulates workflow execution

---

## 🧠 How It Works

* The workflow is represented as a graph:

  * Nodes = steps
  * Edges = connections
* Execution starts from the Start node
* The system traverses nodes using edge connections
* Logs are generated step-by-step during simulation

---

## ▶️ How to Run

```bash
npm install
npm run dev
```

Open:
http://localhost:5173

---

## 🧪 Example Workflow

Start → Task → Approval → Automated → End

Example:

* Collect documents
* Manager approval
* Send email automatically
* Complete workflow

---

## ⚙️ Design Decisions

* Used React Flow for graph-based UI
* Separated UI, node logic, and API layer
* Implemented controlled forms for reliability
* Used adjacency mapping for workflow execution
* Mock API used to simulate backend behavior

---

## ⚠️ Assumptions

* Only one Start node allowed
* Linear execution (first outgoing edge is followed)
* No backend persistence required
* Mock API is sufficient for prototype

---

## 🚀 Future Improvements

* Support branching workflows
* Add cycle detection UI
* Export/Import workflow as JSON
* Undo/Redo functionality
* Auto-layout for better positioning
* Backend integration for saving workflows

---

## 📌 Conclusion

This project demonstrates building a scalable workflow system with React, focusing on modular architecture, dynamic forms, and graph-based execution.
