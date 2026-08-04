function DashboardHeader() {
  return (
    <>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#111827",
            letterSpacing: "-0.03em",
            margin: 0,
            marginBottom: 6,
          }}
        >
          Operations Dashboard
        </h1>

        <p
          style={{
            fontSize: 14,
            color: "#6B7280",
            margin: 0,
          }}
        >
          AI-powered support ticket classification, routing, duplicate prevention,
          and automated team notifications.
        </p>
      </div>
    </>
  );
}

export default DashboardHeader;