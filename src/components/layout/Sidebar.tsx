import type { Page } from "../../types";
import Icon from "../common/Icons";
// ── Sidebar ────────────────────────────────────────────────────────────────
function Sidebar({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
  { id: "dashboard", label: "Dashboard", icon: <Icon.Dashboard /> },
  { id: "tickets", label: "Tickets", icon: <Icon.Tickets /> },
  { id: "workflow", label: "Workflow", icon: <Icon.Workflow /> },
  { id: "analytics", label: "Analytics", icon: <Icon.Analytics /> },
];

  return (
    <aside style={{ width: 240, minWidth: 240, background: "#1F2937", display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0 }}>
      {/* Logo */}
      <div style={{ padding: "28px 24px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 32, height: 32, background: "#10B981", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <div style={{ color: "white", fontWeight: 700, fontSize: 16, letterSpacing: "-0.02em" }}>PayFlow</div>
            <div style={{ color: "#9CA3AF", fontSize: 10, fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase" }}>Support Intelligence</div>
          </div>
        </div>
        <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981" }} />
          <span style={{ color: "#6B7280", fontSize: 11, fontWeight: 500 }}>AI-Powered Support Operations</span>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 12px" }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: "#6B7280", letterSpacing: "0.08em", textTransform: "uppercase", padding: "0 12px", marginBottom: 8 }}>Navigation</div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
              borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 2,
              background: page === item.id ? "rgba(16,185,129,0.15)" : "transparent",
              color: page === item.id ? "#10B981" : "#9CA3AF",
              fontFamily: "inherit", fontSize: 14, fontWeight: page === item.id ? 600 : 400,
              transition: "all 0.15s ease", textAlign: "left",
            }}
            onMouseEnter={(e) => {
              if (page !== item.id) {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)";
                (e.currentTarget as HTMLButtonElement).style.color = "white";
              }
            }}
            onMouseLeave={(e) => {
              if (page !== item.id) {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = "#9CA3AF";
              }
            }}
          >
            {item.icon}
            {item.label}
            
          </button>
        ))}
        <div
    style={{
      borderTop: "1px solid rgba(255,255,255,0.08)",
      margin: "12px 0",
      paddingTop: 12,
    }}
  />

  <button
    onClick={() => setPage("about")}
    style={{
      width: "100%",
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 12px",
      borderRadius: 8,
      border: "none",
      cursor: "pointer",
      background:
        page === "about"
          ? "rgba(16,185,129,0.15)"
          : "transparent",
      color:
        page === "about"
          ? "#10B981"
          : "#9CA3AF",
      fontFamily: "inherit",
      fontSize: 14,
      fontWeight: page === "about" ? 600 : 400,
      transition: "all 0.15s ease",
      textAlign: "left",
    }}
  >
    <svg
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>

    Project Overview
  </button>
  <button
  onClick={() =>
    window.open(
      "https://github.com/bhavanarasamsetti/payflow-support-intelligence",
      "_blank"
    )
  }
  style={{
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    background: "transparent",
    color: "#9CA3AF",
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 400,
    transition: "all 0.15s ease",
    textAlign: "left",
    marginTop: 2,
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
    e.currentTarget.style.color = "white";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = "transparent";
    e.currentTarget.style.color = "#9CA3AF";
  }}
>
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 .5C5.65.5.5 5.65.5 12A11.5 11.5 0 008.35 22.9c.58.1.79-.25.79-.56v-2.02c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.19 1.18a11.1 11.1 0 015.8 0c2.22-1.49 3.19-1.18 3.19-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.03.78 2.08v3.08c0 .31.21.67.8.56A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>

  GitHub Repository
</button>
      </nav>



      

      {/* System status */}
      <div style={{ padding: "16px 24px 20px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: "#6B7280", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>System Status</div>
        {[
          { label: "Google Sheets", ok: true },
          { label: "OpenAI", ok: true },
          { label: "Notion", ok: true },
          { label: "Slack", ok: true },
        ].map((s) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: s.ok ? "#10B981" : "#EF4444", flexShrink: 0 }} />
            <span style={{ color: "#9CA3AF", fontSize: 11 }}>{s.label}</span>
            <span style={{ marginLeft: "auto", color: s.ok ? "#10B981" : "#EF4444", fontSize: 10, fontWeight: 600 }}>{s.ok ? "OK" : "DOWN"}</span>
          </div>
        ))}
        
      </div>
    </aside>
  );
}
export default Sidebar;