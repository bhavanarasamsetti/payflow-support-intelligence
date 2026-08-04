import type { Priority } from "../../types";
import { PRIORITY_COLORS } from "../../constants/priorityColors";

type PriorityBadgeProps = {
  priority: Priority;
};

function PriorityBadge({ priority }: PriorityBadgeProps) {
  const color = PRIORITY_COLORS[priority];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 8px",
        borderRadius: 99,
        background: `${color}18`,
        color,
        fontSize: 11,
        fontWeight: 700,
        fontFamily: "var(--font-mono, monospace)",
      }}
    >
      {priority}
    </span>
  );
}

export default PriorityBadge;