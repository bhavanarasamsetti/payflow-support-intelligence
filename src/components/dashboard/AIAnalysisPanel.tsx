import Icon from "../common/Icons";
import PriorityBadge from "../common/PriorityBadge";
import StatusBadge from "../common/StatusBadge";
import type { Ticket } from "../../types";

type AIAnalysisPanelProps = {
  selectedTicket: Ticket | null;
};

function AIAnalysisPanel({
  selectedTicket,
}: AIAnalysisPanelProps) {
  if (!selectedTicket) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 12,
        padding: 24,
        textAlign: "center",
      }}
    >
      Loading ticket...
    </div>
  );
}
  return (
  <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
    <div
      style={{
        background: "white",
        borderRadius: 12,
        boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "14px 18px",
          borderBottom: "1px solid #F3F4F6",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            background: "#ECFDF5",
            borderRadius: 6,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#10B981",
          }}
        >
          <Icon.Bot />
        </div>

        <div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#111827",
            }}
          >
            AI Classification
          </div>

          <div
            style={{
              fontSize: 11,
              color: "#6B7280",
            }}
          >
            {selectedTicket.id}
          </div>
        </div>

        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          <div
  style={{
    fontSize: 11,
    color: "#6B7280",
  }}
>
  Created
</div>

<div
  style={{
    fontSize: 13,
    fontWeight: 700,
    color: "#10B981",
  }}
>
  {new Date(selectedTicket.created).toLocaleDateString()}
</div>
        </div>
      </div>

      <div
  style={{
    padding: "24px",
  }}
>
              {/* Fields */}
        <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 4 }}>
          Customer
        </div>
        <div
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: "#111827",
            marginBottom: 12,
          }}
        >
          {selectedTicket.customer}
        </div>

        <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 4 }}>
          Subject
        </div>
        <div
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: "#111827",
            marginBottom: 12,
          }}
        >
          {selectedTicket.subject}
        </div>

        <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 4 }}>
          Description
        </div>

        <div
          style={{
            fontSize: 12,
            color: "#374151",
            lineHeight: 1.6,
            marginBottom: 14,
            padding: "10px 12px",
            background: "#F9FAFB",
            borderRadius: 8,
          }}
        >
          {selectedTicket.description}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginBottom: 14,
          }}
        >
          {[
            {
              label: "Priority",
              value: <PriorityBadge priority={selectedTicket.priority} />,
            },
            {
              label: "Category",
              value: (
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#374151",
                  }}
                >
                  {selectedTicket.category}
                </span>
              ),
            },
            {
              label: "Sentiment",
              value: (
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#F59E0B",
                  }}
                >
                  {selectedTicket.sentiment}
                </span>
              ),
            },
            {
              label: "Team",
              value: (
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#3B82F6",
                  }}
                >
                  {selectedTicket.team}
                </span>
              ),
            },
          ].map((f) => (
            <div
              key={f.label}
              style={{
                background: "#F9FAFB",
                borderRadius: 8,
                padding: "8px 10px",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "#9CA3AF",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                {f.label}
              </div>

              {f.value}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              flex: 1,
              background: "#F9FAFB",
              borderRadius: 8,
              padding: "8px 10px",
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: "#9CA3AF",
                fontWeight: 600,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              Escalation
            </div>

            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: selectedTicket.escalation ? "#EF4444" : "#10B981",
              }}
            >
              {selectedTicket.escalation ? "Yes — Escalated" : "No"}
            </span>
          </div>

          <div
            style={{
              flex: 1,
              background: "#F9FAFB",
              borderRadius: 8,
              padding: "8px 10px",
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: "#9CA3AF",
                fontWeight: 600,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              Status
            </div>

            <StatusBadge status={selectedTicket.status} />
          </div>
        </div>
                {/* AI Draft Reply */}
        <div style={{ marginBottom: 14 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "#374151",
              marginBottom: 8,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Icon.Zap />
            AI Draft Reply
          </div>

          <div
            style={{
              fontSize: 12,
              color: "#374151",
              lineHeight: 1.7,
              background: "#FFFBEB",
              border: "1px solid #FDE68A",
              borderRadius: 8,
              padding: "10px 12px",
            }}
          >
            {selectedTicket.aiReply}
          </div>
        </div>
      </div>
      </div>  
    </div>
  );
}

export default AIAnalysisPanel;