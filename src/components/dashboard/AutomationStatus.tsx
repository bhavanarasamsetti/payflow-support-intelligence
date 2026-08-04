import Icon from "../common/Icons";

const STATUS_ITEMS = [
  {
    label: "Google Sheets",
    icon: <Icon.Sheets />,
  },
  {
    label: "GPT-4.1 Classification",
    icon: <Icon.OpenAI />,
  },
  {
    label: "Duplicate Detection",
    icon: <Icon.Shield />,
  },
  {
    label: "Notion Sync",
    icon: <Icon.Notion />,
  },
  {
    label: "Slack Alerts",
    icon: <Icon.Slack />,
  },
];

export default function AutomationStatus() {
  return (
    <div
      style={{
        margin: "18px 0 28px",
      }}
    >
      

      <div
        style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        {STATUS_ITEMS.map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#F0FDF4",
              border: "1px solid #BBF7D0",
              color: "#166534",
              padding: "10px 16px",
              borderRadius: 10,
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            {item.icon}
            {item.label}
          </div>
        ))}
      </div>

      
    </div>
  );
}