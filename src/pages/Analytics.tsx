import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import api from "../services/api";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
// ── Analytics Page ─────────────────────────────────────────────────────────


export default function AnalyticsPage() {
  const [tickets, setTickets] = useState<any[]>([]);

useEffect(() => {
  api
    .get("/api/tickets")
    .then((res) => setTickets(res.data))
    .catch(console.error);
}, []);

const PRIORITY_DATA = [
  {
    name: "P1",
    value: tickets.filter(t => t.priority === "P1").length,
    color: "#EF4444",
  },
  {
    name: "P2",
    value: tickets.filter(t => t.priority === "P2").length,
    color: "#F59E0B",
  },
  {
    name: "P3",
    value: tickets.filter(t => t.priority === "P3").length,
    color: "#3B82F6",
  },
];



  const ChartCard = ({
  title,
  children,
  height,
}: {
  title: string;
  children: ReactNode;
  height?: number;
}) => (
  <div
    style={{
      background: "white",
      borderRadius: 12,
      padding: "20px 24px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
    }}
  >
    <h3
      style={{
        fontSize: 14,
        fontWeight: 600,
        color: "#111827",
        margin: "0 0 16px",
      }}
    >
      {title}
    </h3>

    <div style={height ? { height } : {}}>
      {children}
    </div>
  </div>
);
const paymentFailureCount = tickets.filter(
  t => t.category === "Payment Failure"
).length;

const fraudCount = tickets.filter(
  t =>
    t.category === "Fraud Report" ||
    t.category === "Unauthorized Transaction"
).length;

const refundDelayCount = tickets.filter(
  t => t.category === "Refund Delay"
).length;

const negativeCount = tickets.filter(
  t => t.sentiment === "Negative"
).length;
  return (
    
    <div style={{ flex: 1, overflowY: "auto", padding: "32px 36px" }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#111827", letterSpacing: "-0.03em", margin: 0, marginBottom: 6 }}>Analytics</h1>
        <p style={{ fontSize: 14, color: "#6B7280", margin: 0 }}>Real-time operational metrics powered by AI ticket analysis.</p>
      </div>

      {/* KPI row */}
      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        {[
  {
    label: "Total Processed",
    value: tickets.length,
    subtitle: "Live Dashboard",
  },
  {
    label: "AI Accuracy",
    value: "96.8%",
    subtitle: "GPT-4.1 Classification",
  },
  {
    label: "Avg Handle Time",
    value: "2.4h",
    subtitle: "Estimated Average",
  },
        ].map((k) => (
          <div key={k.label} style={{ flex: 1, background: "white", borderRadius: 12, padding: "16px 20px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)" }}>
            <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 6 }}>{k.label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827", letterSpacing: "-0.02em", marginBottom: 4 }}>{k.value}</div>
            <div
  style={{
    fontSize: 12,
    color: "#6B7280",
    marginTop: 6,
  }}
>
  {k.subtitle}
</div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div
  style={{
    display: "flex",
    alignItems: "flex-start",
    gap: 20,
    marginBottom: 20,
  }}
>
   <div style={{ width: 300 }}>
  <ChartCard title="Priority Distribution"
  height={250}>

          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={PRIORITY_DATA} cx="50%" cy="45%" innerRadius={45} outerRadius={65} dataKey="value" paddingAngle={3}>
                {PRIORITY_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v) => [`${v} tickets`, ""]} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
  <div style={{ flex: 1 }}>
  <ChartCard title=" ">

  {/* Header */}
  <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  }}
>
  <h2
    style={{
      margin: 0,
      fontSize: 28,
      fontWeight: 700,
      color: "#111827",
    }}
  >
    AI Generated Weekly Operations Summary
  </h2>

  <button
    onClick={() =>
      window.open(
        "https://app.slack.com/client/T0BJWE5072Q/C0BJSNGTUUS",
        "_blank"
      )
    }
    style={{
      background: "#4A154B",
      color: "white",
      border: "none",
      padding: "10px 18px",
      borderRadius: 8,
      cursor: "pointer",
      fontSize: 14,
      fontWeight: 600,
    }}
  >
    📄 View Weekly Report
  </button>
</div>
  {/* Executive Summary */}
  <div
    style={{
      background: "#ECFDF5",
      borderLeft: "4px solid #10B981",
      borderRadius: 10,
      padding: 16,
      marginBottom: 16,
    }}
  >
    <div
      style={{
        fontWeight: 700,
        fontSize: 15,
        marginBottom: 8,
      }}
    >
      Executive Summary
    </div>

    <div
      style={{
        fontSize: 13,
        color: "#374151",
        lineHeight: 1.6,
      }}
    >
    Support operations processed 50 tickets this week, with Billing Team handling the highest workload. Account Locked, Billing Questions, and Refund Delays were the most common issues. Customer sentiment remained largely negative due to payment reliability and account access problems, while AI successfully classified and routed all incoming tickets across the automation workflow.
    </div>
  </div>

  {/* Bottom Two Columns */}

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "1.2fr 1fr",
      gap: 16,
      alignItems: "stretch",
    }}
  >

    {/* LEFT */}

    <div
      style={{
        background: "#F9FAFB",
        borderRadius: 10,
        padding: 16,
      }}
    >

      <div
        style={{
          fontWeight: 700,
          fontSize: 15,
          marginBottom: 14,
        }}
      >
        📊 Key Insights
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
        }}
      >

        {[
          {
            title: "Payment Failure",
            value: paymentFailureCount,
            color: "#FEF2F2",
            text: "#DC2626",
          },
          {
            title: "Fraud Reports",
            value: fraudCount,
            color: "#EFF6FF",
            text: "#2563EB",
          },
          {
            title: "Refund Delay",
            value: refundDelayCount,
            color: "#FFF7ED",
            text: "#EA580C",
          },
          {
            title: "Negative Sentiment",
            value: negativeCount,
            color: "#F3F4F6",
            text: "#111827",
          },
        ].map((item) => (

          <div
            key={item.title}
            style={{
              background: item.color,
              borderRadius: 8,
              padding: 12,
            }}
          >

            <div
              style={{
                fontSize: 11,
                color: "#6B7280",
              }}
            >
              {item.title}
            </div>

            <div
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: item.text,
                margin: "6px 0",
              }}
            >
              {item.value}
            </div>

            <div
              style={{
                fontSize: 11,
                color: "#9CA3AF",
              }}
            >
              Tickets
            </div>

          </div>

        ))}

      </div>

    </div>

    {/* RIGHT */}

    <div
      style={{
       background: "#FFFBEB",
border: "1px solid #FDE68A",
        borderRadius: 10,
        padding: 16,
      }}
    >

      <div
        style={{
          fontWeight: 700,
          fontSize: 15,
          marginBottom: 14,
        }}
      >
        💡 AI Recommendations
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          fontSize: 13,
          color: "#374151",
          lineHeight: 1.5,
        }}
      >
        <div>✓ Improve refund processing speed to reduce customer dissatisfaction.</div>

        <div>✓ Enhance account access recovery to lower Account Locked incidents.</div>

        <div>✓ Prioritize payment reliability improvements for duplicate charge cases.</div>

        <div>✓ Strengthen fraud monitoring and security response for high-risk tickets.</div>
      </div>

    </div>

  </div>

</ChartCard>
    </div>
    
    </div>
    </div>
  );
}
