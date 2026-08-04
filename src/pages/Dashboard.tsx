import { useState, useRef, useEffect } from "react";

import type { Page, Ticket } from "../types";


import DashboardHeader from "../components/dashboard/DashboardHeader";

import StatsSection from "../components/dashboard/StatsSection";
import TicketsTable from "../components/dashboard/TicketsTable";
import AIAnalysisPanel from "../components/dashboard/AIAnalysisPanel";
import AutomationStatus from "../components/dashboard/AutomationStatus";
import Icon from "../components/common/Icons";
import api from "../services/api";


export default function DashboardPage({
  setPage,
}: {
  setPage: (p: Page) => void;
}) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [search, setSearch] = useState("");
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  

 useEffect(() => {
  api
    .get("/api/tickets")
    .then((response) => {
       console.log(response.data);
      setTickets(response.data);

      if (response.data.length > 0) {
        setSelectedTicket(response.data[0]);
      }
    })
    .catch((error) => {
      console.error(error);
    });
}, []);

  
 


const filtered = tickets.filter(
  (t) =>
    search === "" ||
    t.id.toLowerCase().includes(search.toLowerCase()) ||
    t.customer.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase())
);
  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "32px 36px",
      }}
    >
      <DashboardHeader />

     
<AutomationStatus />
      <StatsSection tickets={tickets} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: 20,
        }}
      >
        <TicketsTable
          search={search}
          setSearch={setSearch}
          filtered={filtered}
          selectedTicket={selectedTicket}
          setSelectedTicket={setSelectedTicket}
        />

        <AIAnalysisPanel selectedTicket={selectedTicket} />
      </div>
    </div>
  );
}