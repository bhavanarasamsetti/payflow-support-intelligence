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