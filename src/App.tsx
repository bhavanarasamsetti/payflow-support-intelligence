import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import type { Page } from "./types";
import DashboardPage from "./pages/Dashboard";
import TicketsPage from "./pages/Tickets";
import WorkflowPage from "./pages/Workflow";
import AnalyticsPage from "./pages/Analytics";
import AboutPage from "./pages/About";


// ── App Root ───────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<Page>("dashboard");

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Sidebar page={page} setPage={setPage} />
      <main style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh", background: "#F8FAFC", overflow: "hidden" }}>
        {page === "dashboard" && <DashboardPage setPage={setPage} />}
        {page === "tickets" && <TicketsPage />}
        {page === "workflow" && <WorkflowPage />}
        {page === "analytics" && <AnalyticsPage />}
        {page === "about" && <AboutPage />}
      </main>
    </div>
  );
}
