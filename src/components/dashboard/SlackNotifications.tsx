import Icon from "../common/Icons";
import { PRIORITY_COLORS } from "../../constants/priorityColors";

export type SlackMessage = {
  id: string;
  priority: "P1" | "P2" | "P3" | "P4";
  channel: string;
  text: string;
  
  url: string;
};

type SlackNotificationsProps = {
  slackMessages: SlackMessage[];
};

function SlackNotifications({
  slackMessages,
}: SlackNotificationsProps) {
     return (
        
        <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.07)", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F3F4F6", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, background: "#4A154B", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}><Icon.Slack /></div>
              <h2 style={{ fontSize: 14, fontWeight: 600, color: "#111827", margin: 0 }}>Slack Notifications</h2>
            </div>
          </div>
          <div style={{ padding: "12px" }}>
            {slackMessages.map((msg) => (
  <div
    key={msg.id}
    onClick={() => window.open(msg.url, "_blank")}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = "#F3F4F6";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "#F9FAFB";
    }}
    style={{
      background: "#F9FAFB",
      borderRadius: 8,
      padding: "12px",
      marginBottom: 10,
      border: "1px solid #F3F4F6",
      cursor: "pointer",
      transition: "background 0.2s ease",
    }}
  >
                <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "#4A154B", display: "flex", alignItems: "center", justifyContent: "center", color: "white", flexShrink: 0 }}><Icon.Slack /></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#4A154B" }}>PayFlow Bot</span>
                      
                    </div>
                    <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 4 }}>{msg.channel}</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: "#374151", lineHeight: 1.5, marginBottom: 8 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: `${PRIORITY_COLORS[msg.priority]}18`, color: PRIORITY_COLORS[msg.priority], fontWeight: 700, fontSize: 10, padding: "2px 6px", borderRadius: 4, marginRight: 6, fontFamily: "var(--font-mono, monospace)" }}>{msg.priority}</span>
                  {msg.text}
                </div>
                <div style={{ fontSize: 11, color: "#6B7280", fontFamily: "var(--font-mono, monospace)" }}>ref: {msg.id}</div>
              </div>
            ))}
            <button
  onClick={() =>
    window.open(
      "https://payflowsupportbot.slack.com",
      "_blank"
    )
  }
  style={{
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: "8px",
    background: "#4A154B",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: 12,
    fontWeight: 600,
    marginTop: 4,
  }}
>
  <Icon.ExternalLink /> Open Slack
</button>
          </div>
        </div>
      

  );
}
export default SlackNotifications;