import Icon from "../common/Icons";

type DemoControlsProps = {
  runWorkflow: () => void;
  resetWorkflow: () => void;
  running: boolean;
  workflowStep: number;
  workflowDone: boolean;
  WORKFLOW_STEPS: { label: string }[];
};

function DemoControls({
  runWorkflow,
  resetWorkflow,
  running,
  workflowStep,
  workflowDone,
  WORKFLOW_STEPS,
}: DemoControlsProps) {
  return (
    <>
      {/* Demo Controls */}
      <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
        <button
          onClick={runWorkflow}
          disabled={running}
          style={{
            display: "flex", alignItems: "center", gap: 8, padding: "10px 20px",
            background: running ? "#6B7280" : "#10B981", color: "white", border: "none",
            borderRadius: 8, cursor: running ? "not-allowed" : "pointer", fontFamily: "inherit",
            fontSize: 14, fontWeight: 600, boxShadow: "0 2px 8px rgba(16,185,129,0.3)",
            transition: "all 0.2s",
          }}
        >
          <Icon.Play />
          {running ? "Running Workflow…" : "Run AI Workflow"}
        </button>
        <button
          onClick={resetWorkflow}
          style={{
            display: "flex", alignItems: "center", gap: 8, padding: "10px 20px",
            background: "white", color: "#374151", border: "1px solid #E5E7EB",
            borderRadius: 8, cursor: "pointer", fontFamily: "inherit",
            fontSize: 14, fontWeight: 600, transition: "all 0.2s",
          }}
        >
          <Icon.Reset />
          Reset Environment
        </button>

        {/* Workflow progress indicator */}
        {workflowStep >= 0 && (
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 0, background: "white", borderRadius: 8, border: "1px solid #E5E7EB", padding: "0 4px", overflow: "hidden" }}>
            {WORKFLOW_STEPS.map((step, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                <div style={{
                  flex: 1, display: "flex", alignItems: "center", gap: 6, padding: "8px 12px",
                  borderRadius: 6,
                  background: i < workflowStep ? "#D1FAE5" : i === workflowStep ? "#ECFDF5" : "transparent",
                  transition: "all 0.3s",
                }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: "50%",
                    background: i < workflowStep ? "#10B981" : i === workflowStep ? "#10B981" : "#E5E7EB",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: i <= workflowStep ? "white" : "#9CA3AF",
                    flexShrink: 0, fontSize: 10, fontWeight: 700,
                    transition: "all 0.3s",
                  }}>
                    {i < workflowStep ? <Icon.Check /> : i + 1}
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: i <= workflowStep ? "#065F46" : "#9CA3AF", whiteSpace: "nowrap" }}>{step.label}</span>
                </div>
                {i < WORKFLOW_STEPS.length - 1 && (
                  <div style={{ width: 16, flexShrink: 0, height: 1, background: "#E5E7EB" }} />
                )}
              </div>
            ))}
            {workflowDone && (
              <div style={{ padding: "8px 12px", display: "flex", alignItems: "center", gap: 6, color: "#065F46", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>
                <Icon.CheckCircle /> Completed
              </div>
            )}
          </div>
        )}
      </div>

    </>
  );
}

export default DemoControls;