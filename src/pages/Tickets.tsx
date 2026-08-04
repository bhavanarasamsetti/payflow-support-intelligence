import type { Priority } from "../types";
import { useEffect, useState } from "react";
import api from "../services/api";
import type { SlackMessage } from "../components/dashboard/SlackNotifications";
import Icon from "../components/common/Icons";
import PriorityBadge from "../components/common/PriorityBadge";
import StatusBadge from "../components/common/StatusBadge";
import SlackNotifications from "../components/dashboard/SlackNotifications";

export default function TicketsPage() {
const [tickets, setTickets] = useState<any[]>([]);
const [selectedTicket, setSelectedTicket] = useState<any | null>(null);
const notionTickets = tickets
  .slice(0, 10)
  .map((ticket) => ({
    ...ticket,
    created: new Date(ticket.created).toLocaleDateString(),
}));

useEffect(() => {
  api
    .get("/api/tickets")
    .then((res) => {
      console.log(res.data);
      setTickets(res.data);

if (res.data.length > 0) {
  setSelectedTicket(res.data[0]);
}
    })
    .catch(console.error);
}, []);
const latestTicket = selectedTicket;

const steps = [
  {
    label: "Google Sheets",
    
    msg: latestTicket
      ? `Read ticket ${latestTicket.id} — ${latestTicket.subject}`
      : "Waiting for new ticket...",
    icon: <Icon.Sheets />,
    color: "#34A853",
  },
  {
    label: "OpenAI Classification",
   
    msg: latestTicket
      ? `Priority: ${latestTicket.priority} | Category: ${latestTicket.category}`
      : "Classifying ticket...",
    icon: <Icon.OpenAI />,
    color: "#10B981",
  },
  {
    label: "Duplicate Detection",
   
    msg: "No duplicate found — ticket is unique",
    icon: <Icon.Shield />,
    color: "#3B82F6",
  },
  {
    label: "Notion Database",
    
    msg: latestTicket
      ? `${latestTicket.id} saved to PayFlow Support DB`
      : "Saving ticket...",
    icon: <Icon.Notion />,
    color: "#374151",
  },
  {
    label: "Slack Notification",
    
    msg:
      latestTicket?.priority === "P1"
        ? "#urgent-support notified with P1 escalation"
        : latestTicket
        ? `${latestTicket.team} notified`
        : "Sending notification...",
    icon: <Icon.Slack />,
    color: "#4A154B",
  },
];

const slackMessages: SlackMessage[] = [
  {
    id: "PF-1050",
    priority: "P1",
    channel: "#urgent-support",
    url: "https://app.slack.com/client/T0BJWE5072Q/C0BKMVC6RCG",
    text: "Isaac Price — Duplicate transaction",
  },

  {
    id: "PF-1048",
    priority: "P2",
    channel: "#payments-team",
    url: "https://app.slack.com/client/T0BJWE5072Q/C0BJTJTQFD0",
    text: "Gabriel Kelly — Card charged but payment failed",
  },

  {
    id: "PF-1043",
    priority: "P2",
    channel: "#billing-team",
    url: "https://app.slack.com/client/T0BJWE5072Q/C0BJC8C54MV",
    text: "Zoe Richardson — Refund still pending",
  },
];
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "32px 36px" }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#111827", letterSpacing: "-0.03em", margin: 0, marginBottom: 6 }}>Integration Activity</h1>
        <p style={{ fontSize: 14, color: "#6B7280", margin: 0 }}>Real-time view of all integration touchpoints — from ticket ingestion to team notification.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr 300px", gap: 20 }}>
        {/* Workflow Timeline */}
        <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.07)", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F3F4F6" }}>
            <h2 style={{ fontSize: 14, fontWeight: 600, color: "#111827", margin: 0 }}>Workflow Activity</h2>
            <p
  style={{
    fontSize: 12,
    color: "#6B7280",
    margin: "4px 0 0",
  }}
>
  Latest workflow execution
</p>
          </div>
          <div style={{ padding: "20px" }}>
            {steps.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 14, position: "relative" }}>
                {/* Line */}
                {i < steps.length - 1 && (
                  <div style={{ position: "absolute", left: 15, top: 32, width: 2, height: "calc(100% - 16px)", background: "#D1FAE5" }} />
                )}
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#ECFDF5", border: "2px solid #10B981", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, zIndex: 1 }}>
                  <span style={{ color: "#10B981", display: "flex" }}>{step.icon}</span>
                </div>
                <div style={{ flex: 1, paddingBottom: i < steps.length - 1 ? 20 : 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{step.label}</span>
                    <span style={{ width: 16, height: 16, borderRadius: "50%", background: "#10B981", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon.Check /></span>
                  </div>
                  
                  <div style={{ fontSize: 12, color: "#374151", background: "#F9FAFB", borderRadius: 6, padding: "6px 10px" }}>{step.msg}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 16, padding: "10px 14px", background: "#D1FAE5", borderRadius: 8, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#10B981" }}><Icon.CheckCircle /></span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#065F46" }}>Pipeline completed successfully.</span>
            </div>
          </div>
        </div>

        {/* Notion DB */}
        <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.07)", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F3F4F6", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 28, height: 28, background: "#F3F4F6", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon.Notion /></div>
              <div>
                <h2 style={{ fontSize: 14, fontWeight: 600, color: "#111827", margin: 0 }}>Notion Ticket Database</h2>
                <p style={{ fontSize: 11, color: "#10B981", margin: 0, fontWeight: 500 }}>✓ Successfully saved</p>
              </div>
            </div>
            <button
  onClick={() =>
    window.open(
      "https://app.notion.com/p/3a59b76e5ba7803aa1c6eb90e2900f54?v=3a59b76e5ba780f4b222000c03e4a8b9",
      "_blank"
    )
  }
  style={{
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "7px 14px",
    background: "#111827",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: 12,
    fontWeight: 600,
  }}
>
  <Icon.ExternalLink /> Open Notion
</button>
          </div>

          {/* Notion-style table */}
          <div style={{ padding: "0" }}>
            <div style={{ display: "grid", gridTemplateColumns: "120px 60px 160px 140px 110px", borderBottom: "1px solid #F3F4F6", padding: "8px 20px", gap: 0 }}>
              {["Ticket ID", "Priority", "Category", "Created", "Status"].map((h) => (
                <div key={h} style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</div>
              ))}
            </div>
           {notionTickets.map((t) => (
  <div
    key={t.id}
    onClick={() => setSelectedTicket(t)} style={{
  display: "grid",
  gridTemplateColumns: "120px 60px 160px 140px 110px",
  padding: "10px 20px",
  borderBottom: "1px solid #F9FAFB",
  alignItems: "center",
  cursor: "pointer",
  transition: "background 0.2s",
  background:
    selectedTicket?.id === t.id ? "#ECFDF5" : "transparent",
}}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#F9FAFB")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                <div style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 12, color: "#374151", fontWeight: 600 }}>{t.id}</div>
                <div><PriorityBadge priority={t.priority} /></div>
                <div style={{ fontSize: 12, color: "#374151" }}>{t.category}</div>
                <div style={{ fontSize: 11, color: "#9CA3AF", fontFamily: "var(--font-mono, monospace)" }}>{t.created}</div>
                <div><StatusBadge status={t.status} /></div>
              </div>
            ))}
          </div>
        </div>

        <SlackNotifications slackMessages={slackMessages} />

       
          
                
      </div>
    </div>
  );
}