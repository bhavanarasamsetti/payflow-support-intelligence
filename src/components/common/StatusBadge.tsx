import type { TicketStatus } from "../../types";
import { STATUS_COLORS } from "../../constants/statusColors";

type StatusBadgeProps = {
  status: TicketStatus;
};

function StatusBadge({ status }: StatusBadgeProps) {
  const colors = STATUS_COLORS[status] ?? STATUS_COLORS["New"];
const { bg, text } = colors;

  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 10px",
        borderRadius: 99,
        background: bg,
        color: text,
        fontSize: 11,
        fontWeight: 600,
      }}
    >
      {status}
    </span>
  );
}

export default StatusBadge;