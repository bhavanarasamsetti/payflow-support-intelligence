import type { ReactNode } from "react";

import Icon from "../components/common/Icons";
import workflowImage from "../assets/workflow.png";
// ── Workflow Page ──────────────────────────────────────────────────────────
interface WorkflowNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  color: string;
  icon?: ReactNode;
  type?: "trigger" | "condition" | "action";
}

const NODES: WorkflowNode[] = [
  { id: "trigger", label: "Manual Trigger", sub: "Start workflow", x: 380, y: 40, color: "#F59E0B", type: "trigger" },
  { id: "sheets", label: "Google Sheets", sub: "Read new tickets", x: 380, y: 130, color: "#34A853", icon: <Icon.Sheets /> },
  { id: "ifstatus", label: "IF Status = New", sub: "Route ticket", x: 380, y: 220, color: "#3B82F6", type: "condition" },
  { id: "openai", label: "OpenAI", sub: "Classify ticket", x: 380, y: 310, color: "#10B981", icon: <Icon.OpenAI /> },
  { id: "parse", label: "Parse AI Response", sub: "Extract fields", x: 380, y: 400, color: "#8B5CF6" },
  { id: "loop", label: "Loop Over Items", sub: "Process each ticket", x: 380, y: 490, color: "#F59E0B" },
  { id: "search", label: "Search in Notion", sub: "Duplicate detection", x: 380, y: 580, color: "#374151", icon: <Icon.Notion /> },
  { id: "exists", label: "Ticket Exists?", sub: "Branch on result", x: 380, y: 670, color: "#EF4444", type: "condition" },
  { id: "create", label: "Create Ticket", sub: "Save to Notion", x: 240, y: 760, color: "#374151", icon: <Icon.Notion /> },
  { id: "updatesheet", label: "Update Google Sheet", sub: "Mark as processed", x: 240, y: 850, color: "#34A853", icon: <Icon.Sheets /> },
  { id: "slack", label: "Slack Notification", sub: "Alert assigned team", x: 240, y: 940, color: "#4A154B", icon: <Icon.Slack /> },
];

const EDGES: [string, string, string?][] = [
  ["trigger", "sheets"],
  ["sheets", "ifstatus"],
  ["ifstatus", "openai"],
  ["openai", "parse"],
  ["parse", "loop"],
  ["loop", "search"],
  ["search", "exists"],
  ["exists", "create", "No Duplicate"],
  ["create", "updatesheet"],
  ["updatesheet", "slack"],
];

export default function WorkflowPage() {
  const getNode = (id: string) => NODES.find((n) => n.id === id)!;

  const canvasW = 760;
  const canvasH = 1060;

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "32px 36px" }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: "#111827", letterSpacing: "-0.03em", margin: 0, marginBottom: 6 }}>Automation Workflow</h1>
            <p style={{ fontSize: 14, color: "#6B7280", margin: 0 }}>End-to-end support ticket processing across n8n, OpenAI, Google Sheets, Notion, and Slack.</p>
          </div>
          <button
  onClick={() =>
    window.open(
      "http://localhost:5678/workflow/XZhThIZ4bYvWgqzy",
      "_blank"
    )
  }
  style={{
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 18px",
    background: "#FF6D5A",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 600,
    boxShadow: "0 2px 8px rgba(255,109,90,0.3)",
  }}
>
  <Icon.ExternalLink />
  Open in n8n
</button>
        </div>

       
      </div>
<div
  style={{
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  }}
>
  <span
    style={{
      background: "#ECFDF3",
      color: "#027A48",
      padding: "4px 10px",
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 600,
    }}
  >
    Production Workflow
  </span>

  <h3
    style={{
      margin: 0,
      fontSize: 20,
      fontWeight: 700,
      color: "#111827",
    }}
  >
    n8n Automation Pipeline
  </h3>
</div>
     <div
  style={{
    background: "#fff",
    borderRadius: 12,
    padding: 16, // was 24
    boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
  }}
>
  <img
    src={workflowImage}
    alt="PayFlow n8n Workflow"
    style={{
      width: "100%",
      display: "block",
      borderRadius: 8,
    }}
  />
</div>
    </div>
  );
}
