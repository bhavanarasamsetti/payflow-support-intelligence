import Icon from "../common/Icons";
import PriorityBadge from "../common/PriorityBadge";
import StatusBadge from "../common/StatusBadge";
import type { Ticket } from "../../types";

type TicketsTableProps = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  filtered: Ticket[];
  selectedTicket: Ticket | null;
  setSelectedTicket: React.Dispatch<React.SetStateAction<Ticket | null>>;
};

function TicketsTable({
  search,
  setSearch,
  filtered,
  selectedTicket,
  setSelectedTicket,
}: TicketsTableProps) {
      return (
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
          padding: "16px 20px",
          borderBottom: "1px solid #F3F4F6",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h2
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: "#111827",
            margin: 0,
          }}
        >
          Recent Support Tickets
        </h2>

        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#9CA3AF",
              pointerEvents: "none",
            }}
          >
            <Icon.Search />
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Ticket ID, Customer, Category…"
            style={{
              padding: "7px 12px 7px 32px",
              border: "1px solid #E5E7EB",
              borderRadius: 8,
              fontSize: 13,
              fontFamily: "inherit",
              width: 280,
              outline: "none",
              background: "#F9FAFB",
              color: "#111827",
            }}
          />
        </div>
      </div>

      <div
  style={{
    overflowX: "auto",
    maxHeight: 620,      // around 10 rows
    overflowY: "auto",
    scrollbarWidth: "thin",
  }}
>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 13,
          }}
        >
          <thead
  style={{
    position: "sticky",
    top: 0,
    zIndex: 2,
    background: "#F9FAFB",
  }}
>
            <tr style={{ background: "#F9FAFB" }}>
              {[
                "Ticket ID",
                "Customer",
                "Subject",
                "Priority",
                "Category",
                "Team",
                "Status",
              ].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "10px 16px",
                    textAlign: "left",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#6B7280",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                    borderBottom: "1px solid #F3F4F6",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filtered.map((ticket) => (
              <tr
                key={ticket.id}
                onClick={() => setSelectedTicket(ticket)}
                style={{
                  cursor: "pointer",
                  borderBottom: "1px solid #F9FAFB",
                 background:
  selectedTicket?.id === ticket.id ? "#F0FDF4" : "white",
                  transition: "background 0.12s",
                }}
              >
                <td
                  style={{
                    padding: "12px 16px",
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: 12,
                    color: "#3B82F6",
                    fontWeight: 600,
                  }}
                >
                  {ticket.id}
                </td>

                <td
                  style={{
                    padding: "12px 16px",
                    color: "#111827",
                    fontWeight: 500,
                  }}
                >
                  {ticket.customer}
                </td>

                <td
                  style={{
                    padding: "12px 16px",
                    color: "#374151",
                    maxWidth: 200,
                  }}
                >
                  <div
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {ticket.subject}
                  </div>
                </td>

                <td style={{ padding: "12px 16px" }}>
                  <PriorityBadge priority={ticket.priority} />
                </td>

                <td style={{ padding: "12px 16px", color: "#6B7280" }}>
                  {ticket.category}
                </td>

                <td
                  style={{
                    padding: "12px 16px",
                    color: "#6B7280",
                    whiteSpace: "nowrap",
                  }}
                >
                  {ticket.team}
                </td>

                <td style={{ padding: "12px 16px" }}>
                  <StatusBadge status={ticket.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TicketsTable;