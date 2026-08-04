export default function AboutPage() {
  return (
    <div
      style={{
        background: "#FAFBFC",
        minHeight: "100vh",
        padding: "18px 28px",
        overflowY: "auto",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Top Navigation */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "#6B7280",
          }}
        >
       
        </div>

        <div
          style={{
            color: "#9CA3AF",
            fontSize: 15,
            fontWeight: 500,
          }}
        >
          
        </div>
      </div>

     
      {/* Hero */}

      <div
  style={{
    maxWidth: "100%",
    marginBottom: 28,
  }}
>
       

        <h1
          style={{
            margin: 0,
            fontSize: 48,
            lineHeight: 1.05,
            fontWeight: 700,
            color: "#111827",
            letterSpacing: "-0.04em",
          }}
        >
          PayFlow Support Intelligence
        </h1>

       <p
  style={{
    marginTop: 18,
    color: "#4B5563",
    fontSize: 16,
    lineHeight: 1.7,
    maxWidth: 1100,
  }}
>
          An AI-powered customer support automation platform that classifies
          support tickets, automates routing, synchronizes business systems and
          provides operational analytics.
        </p>
      </div>

      <div
        style={{
         borderTop:"1px solid #E5E7EB",
marginBottom:20,
        }}
      />
            {/* 01 */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 18,
        }}
      >
        <div
          style={{
            width: 40,
            color: "#9CA3AF",
            fontSize: 18,
            fontWeight: 500,
          }}
        >
          01
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: 28,
            color: "#111827",
            fontWeight: 600,
          }}
        >
          End-to-End Workflow
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          overflowX: "auto",
          paddingBottom: 18,
          marginBottom:24,
        }}
      >
        {[
          {
            title: "Customer\nTicket",
            sub: "Support request",
            border: "#86EFAC",
            bg: "#F0FDF4",
          },
          {
            title: "OpenAI\nClassification",
            sub: "GPT-4.1 Mini",
          },
          {
            title: "Priority &\nSentiment",
            sub: "Detection layer",
          },
          {
            title: "n8n\nAutomation",
            sub: "Workflow engine",
          },
          {
            title: "Google Sheets",
            sub: "Data sync",
          },
          {
            title: "Notion\nDatabase",
            sub: "Record storage",
          },
          {
            title: "Slack\nNotification",
            sub: "Team alert",
          },
          {
            title: "Analytics\nDashboard",
            sub: "Reporting layer",
            border: "#93C5FD",
            bg: "#EFF6FF",
          },
        ].map((step, index) => (
          <div
            key={step.title}
            style={{
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            <div
              style={{
               width: 120,
                height: 92,
                background: step.bg || "#FFFFFF",
                border: `1px solid ${step.border || "#E5E7EB"}`,
                borderRadius: 18,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                padding: 10,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background:
                    step.border === "#86EFAC"
                      ? "#16A34A"
                      : step.border === "#93C5FD"
                      ? "#2563EB"
                      : "#9CA3AF",
                  marginBottom: 12,
                }}
              />

              <div
                style={{
                  whiteSpace: "pre-line",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#1F2937",
                  lineHeight: 1.35,
                }}
              >
                {step.title}
              </div>

              <div
                style={{
                  marginTop: 6,
                  fontSize: 11,
                  color: "#9CA3AF",
                }}
              >
                {step.sub}
              </div>
            </div>

            {index !== 7 && (
              <div
                style={{
                  fontSize: 22,
                  color: "#D1D5DB",
                  margin: "0 8px",
                }}
              >
                →
              </div>
            )}
          </div>
        ))}
      </div>

      
            {/* Divider */}

      <div
        style={{
          borderTop: "1px solid #E5E7EB",
          marginBottom: 56,
        }}
      />

      {/* 02 */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 18,
        }}
      >
        <div
          style={{
            width: 40,
            color: "#9CA3AF",
            fontSize: 18,
          }}
        >
          02
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: 28,
            fontWeight: 600,
            color: "#111827",
          }}
        >
          Technology Stack
        </h2>
      </div>

      <div
        style={{
          border: "1px solid #E5E7EB",
          borderRadius: 18,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "repeat(5,1fr)",
          marginBottom:30,
        }}
      >
        {[
          {
title:"FRONTEND",
text:"React • TS • Vite"
},
          {
title:"BACKEND",
text:"Node.js • Express"
},

{
title:"AI",
text:"GPT-4.1 Mini"
},

{
title:"AUTOMATION",
text:"n8n • Docker"
},

{
title:"INTEGRATIONS",
text:"Sheets • Notion • Slack"
},
        ].map((section, index) => (
          <div
            key={section.title}
            style={{
              padding:"16px 20px",
              borderRight:
                index !== 4 ? "1px solid #E5E7EB" : "none",
            }}
          >
            <div
              style={{
                fontSize: 13,
                letterSpacing: ".12em",
                color: "#9CA3AF",
                fontWeight: 700,
                marginBottom: 26,
              }}
            >
              {section.title}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  color: "#111827",
                  fontWeight: 600,
                  lineHeight:1.5
                }}
              >
                {section.text}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}

      <div
        style={{
          borderTop: "1px solid #E5E7EB",
          marginBottom: 56,
        }}
      />
            {/* 03 */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 18,
        }}
      >
        <div
          style={{
            width: 40,
            color: "#9CA3AF",
            fontSize: 18,
          }}
        >
          03
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: 28,
            fontWeight: 600,
            color: "#111827",
          }}
        >
          Key Capabilities
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap:"10px 36px",
          marginBottom: 26,
        }}
      >
        {[
          "AI Ticket Classification",
          "Priority Detection",
          "Sentiment Analysis",
          "Automatic Team Routing",
          "Google Sheets Synchronization",
          "Notion Database Integration",
          "Slack Notifications",
          "Executive Analytics Dashboard",
        ].map((item) => (
          <div
            key={item}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              paddingBottom: 8,
              
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                border: "2px solid #34D399",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#34D399",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              ✓
            </div>

            <span
              style={{
                fontSize: 16,
                color: "#374151",
              }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}

      <div
        style={{
          borderTop: "1px solid #E5E7EB",
          paddingTop:12,
          textAlign: "center",
          color: "#9CA3AF",
          fontSize: 15,
          paddingBottom:10,
        }}
      >
        <div
style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
fontSize:13,
color:"#9CA3AF"
}}
>

<span>Enterprise AI Support Platform</span>

<span>React • OpenAI • n8n • Slack</span>

</div>
      </div>

    </div>
  );
}