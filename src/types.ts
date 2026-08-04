// ── Types ──────────────────────────────────────────────────────────────────
export type Page =
  | "dashboard"
  | "tickets"
  | "workflow"
  | "analytics"
  | "about";
export type Priority = "P1" | "P2" | "P3" | "P4";
export type TicketStatus =
  | "New"
  | "Open"
  | "In Progress"
  | "Resolved"
  | "Escalated";

export interface Ticket {
  id: string;
  customer: string;
  subject: string;
  priority: Priority;
  category: string;
  team: string;
  status: TicketStatus;
  sentiment: string;
  escalation: boolean;
  confidence: number;
  description: string;
  aiReply: string;
  aiReasoning: string[];
  created: string;
}
