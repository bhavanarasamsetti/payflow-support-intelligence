import Icon from "../common/Icons";
import StatCard from "../common/StatCard";

import type { Ticket } from "../../types";

function StatsSection({ tickets }: { tickets: Ticket[] }) {
  const totalTickets = tickets.length;

  const criticalTickets = tickets.filter(
    (ticket) => ticket.priority === "P1"
  ).length;

  const escalatedTickets = tickets.filter(
    (ticket) => ticket.escalation
  ).length;

  const newTickets = tickets.filter(
    (ticket) => ticket.status === "New"
  ).length;

  return (
    <div style={{ display: "flex", gap: 16, marginBottom: 28 }}>
      <StatCard
        label="Total Tickets"
        value={totalTickets.toLocaleString()}
        sub="All time"
        color="#3B82F6"
        icon={<Icon.Ticket />}
      />

      <StatCard
  label="New Tickets"
  value={newTickets.toString()}
  sub="Currently in queue"
  color="#10B981"
  icon={<Icon.CheckCircle />}
/>

      <StatCard
        label="Critical (P1)"
        value={criticalTickets.toString()}
        sub="Requires immediate action"
        color="#EF4444"
        icon={<Icon.Alert />}
      />

      <StatCard
  label="Escalated"
  value={escalatedTickets.toString()}
  sub="Sent to specialist teams"
  color="#F59E0B"
  icon={<Icon.Shield />}
/>

      <StatCard
  label="AI Classified"
  value={totalTickets.toString()}
  sub="Processed by OpenAI"
  color="#8B5CF6"
  icon={<Icon.Clock />}
/>
    </div>
  );
}

export default StatsSection;