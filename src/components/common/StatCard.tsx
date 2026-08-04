import type { ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: string;
  sub: string;
  color: string;
  icon: ReactNode;
};

function StatCard({
  label,
  value,
  sub,
  color,
  icon,
}: StatCardProps) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: 12,
        padding: "20px 24px",
        boxShadow:
          "0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
        flex: 1,
        minWidth: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "#6B7280",
            letterSpacing: "0.02em",
          }}
        >
          {label}
        </div>

        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: `${color}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color,
          }}
        >
          {icon}
        </div>
      </div>

      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: "#111827",
          letterSpacing: "-0.03em",
          marginBottom: 4,
        }}
      >
        {value}
      </div>

      <div
        style={{
          fontSize: 12,
          color: "#6B7280",
        }}
      >
        {sub}
      </div>
    </div>
  );
}

export default StatCard;