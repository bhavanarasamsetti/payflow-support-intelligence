import type { TicketStatus } from "../types";

export const STATUS_COLORS: Record<
  TicketStatus,
  {
    bg: string;
    text: string;
  }
> = {
  New: { bg: "#FEF3C7", text: "#92400E" },

  Open: { bg: "#FEF3C7", text: "#92400E" },

  "In Progress": { bg: "#DBEAFE", text: "#1D4ED8" },

  Resolved: { bg: "#D1FAE5", text: "#065F46" },

  Escalated: { bg: "#FEE2E2", text: "#991B1B" },
};