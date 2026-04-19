"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useEvent } from "../context";

export default function Dashboard() {
  const router = useRouter();
  const { 
    notes, setNotes, 
    vendors, setVendors, 
    eventType, setEventType, 
    crowdLevel, setCrowdLevel, 
    tasks, alerts,
    childSafetyActive, setChildSafetyActive,
    emergencyActive, triggerEmergency
  } = useEvent();
  
  const [budget, setBudget] = useState(100000);
  const [spent, setSpent] = useState(72000);
  const [newVendorName, setNewVendorName] = useState("");
  const [newVendorContact, setNewVendorContact] = useState("");
  const [newVendorCat, setNewVendorCat] = useState("food");
  const [eventDesc, setEventDesc] = useState("");

  const addVendor = () => {
    if (!newVendorName || !newVendorContact) return;
    setVendors([...vendors, { name: newVendorName, contact: newVendorContact, category: newVendorCat, status: "active" }]);
    setNewVendorName("");
    setNewVendorContact("");
  };

  const handleEventAdapt = (desc: string) => {
    setEventDesc(desc);
    const lowDesc = desc.toLowerCase();
    if (lowDesc.includes("wedding")) setEventType("wedding");
    else if (lowDesc.includes("concert")) setEventType("energetic");
    else if (lowDesc.includes("corporate")) setEventType("professional");
  };

  const completedTasks = tasks.filter((t: any) => t.status === "done").length;
  const taskProgress = (completedTasks / tasks.length) * 100;
  
  const budgetProgress = (spent / budget) * 100;
  const budgetColor = budgetProgress > 80 ? "#ef4444" : budgetProgress > 50 ? "#f59e0b" : "#10b981";

  const getTheme = () => {
    if (eventType === "wedding") return { accent: "#fbcfe8", glow: "rgba(251, 207, 232, 0.2)" };
    if (eventType === "energetic") return { accent: "#22d3ee", glow: "rgba(34, 211, 238, 0.2)" };
    return { accent: "#818cf8", glow: "rgba(129, 140, 248, 0.2)" };
  };
  const theme = getTheme();

  const cardStyle = {
    padding: "24px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
  };

  const headerStyle = {
    fontSize: "20px",
    fontWeight: "bold" as const,
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: theme.accent
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "black" }}>
      <main style={{ maxWidth: "1200px", width: "100%", margin: "0 auto", padding: "24px" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
          <div>
            <h1 style={{ fontSize: "36px", fontWeight: "800", margin: 0 }}>Command Center</h1>
            <p style={{ margin: "5px 0 0 0", opacity: 0.5 }}>Real-time Operations Monitoring</p>
          </div>
          <button 
            onClick={() => router.push("/")}
            style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "white", padding: "12px 24px", borderRadius: "14px", cursor: "pointer", fontWeight: "bold" }}
          >
            Logout
          </button>
        </header>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "24px" }}>
          
          {/* Live Status Panel */}
          <section style={{ ...cardStyle, border: emergencyActive ? "2px solid #ef4444" : `2px solid ${theme.accent}44`, boxShadow: emergencyActive ? "0 0 30px rgba(239, 68, 68, 0.4)" : `0 0 20px ${theme.glow}` }}>
            <div style={{ ...headerStyle, color: emergencyActive ? "#ef4444" : theme.accent }}>🛰️ {emergencyActive ? "CRITICAL STATUS" : "LIVE STATUS"}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ background: "rgba(255,255,255,0.03)", padding: "20px", borderRadius: "15px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                  <span style={{ opacity: 0.6, fontSize: "14px" }}>Crowd Density</span>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <span style={{ fontSize: "10px", color: "#10b981", fontWeight: "bold" }}>↑ INCREASING</span>
                    <span style={{ padding: "4px 10px", borderRadius: "20px", background: crowdLevel === "high" ? "#ef4444" : "#10b981", fontSize: "10px", fontWeight: "bold" }}>LIVE</span>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: "28px", fontWeight: "bold", color: crowdLevel === "high" ? "#ef4444" : "#10b981", textTransform: "uppercase" }}>{crowdLevel}</p>
              </div>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                <div style={{ background: "rgba(255,255,255,0.03)", padding: "15px", borderRadius: "12px" }}>
                  <p style={{ margin: 0, opacity: 0.5, fontSize: "12px" }}>STAFF ACTIVE</p>
                  <p style={{ margin: "5px 0 0 0", fontSize: "20px", fontWeight: "bold" }}>24 / 30</p>
                </div>
                <div style={{ background: "rgba(255,255,255,0.03)", padding: "15px", borderRadius: "12px" }}>
                  <p style={{ margin: 0, opacity: 0.5, fontSize: "12px" }}>ACTIVE ALERTS</p>
                  <p style={{ margin: "5px 0 0 0", fontSize: "20px", fontWeight: "bold", color: alerts.length > 0 ? "#ef4444" : "white" }}>{alerts.length.toString().padStart(2, '0')}</p>
                </div>
              </div>

              <div style={{ ...cardStyle, background: childSafetyActive ? "rgba(16, 185, 129, 0.1)" : "rgba(255,255,255,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "14px", fontWeight: "bold" }}>👶 Child Safety Zone</span>
                  <button 
                    onClick={() => setChildSafetyActive(!childSafetyActive)}
                    style={{ padding: "6px 12px", borderRadius: "8px", background: childSafetyActive ? "#10b981" : "rgba(255,255,255,0.1)", color: "white", border: "none", fontSize: "12px", fontWeight: "bold" }}
                  >
                    {childSafetyActive ? "ACTIVE" : "INACTIVE"}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Operations & Tasks */}
          <section style={cardStyle}>
            <div style={headerStyle}>⚙️ OPERATIONS</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <span style={{ fontSize: "14px", opacity: 0.7 }}>Task Completion</span>
                  <span style={{ fontSize: "14px", fontWeight: "bold" }}>{completedTasks} / {tasks.length}</span>
                </div>
                <div style={{ width: "100%", height: "8px", background: "rgba(255,255,255,0.1)", borderRadius: "10px", overflow: "hidden" }}>
                  <div style={{ width: `${taskProgress}%`, height: "100%", background: theme.accent, transition: "width 0.5s ease" }}></div>
                </div>
              </div>

              <div>
                <p style={{ margin: "0 0 10px 0", fontSize: "14px", opacity: 0.7 }}>Management Notes</p>
                <textarea 
                  placeholder="Broadcast to staff..." 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  style={{ width: "100%", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "12px", color: "white", minHeight: "100px", boxSizing: "border-box", outline: "none" }}
                />
              </div>
              
              <div style={{ background: "rgba(255,255,255,0.02)", padding: "20px", borderRadius: "15px" }}>
                <p style={{ margin: "0 0 12px 0", fontSize: "14px", opacity: 0.6 }}>Vendors & Logistics</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "15px" }}>
                  {vendors.map((v: any, i: number) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px", padding: "8px", background: "rgba(255,255,255,0.03)", borderRadius: "8px" }}>
                      <span>{v.name}</span>
                      <span style={{ fontSize: "10px", background: "rgba(255,255,255,0.1)", padding: "2px 6px", borderRadius: "4px", textTransform: "uppercase" }}>{v.category || "vendor"}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <input 
                    placeholder="Vendor Name" 
                    value={newVendorName}
                    onChange={(e) => setNewVendorName(e.target.value)}
                    style={{ flex: 1, background: "#000", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "8px", color: "white", fontSize: "12px" }}
                  />
                  <select 
                    value={newVendorCat}
                    onChange={(e) => setNewVendorCat(e.target.value)}
                    style={{ background: "#000", border: "1px solid rgba(255,255,255,0.1)", color: "white", borderRadius: "8px", padding: "8px", fontSize: "12px" }}
                  >
                    <option value="food">Food</option>
                    <option value="security">Security</option>
                    <option value="logistics">Logistics</option>
                  </select>
                  <button onClick={addVendor} style={{ padding: "8px 15px", borderRadius: "8px", background: "white", color: "black", border: "none", fontSize: "12px", fontWeight: "bold" }}>Add</button>
                </div>
              </div>
            </div>
          </section>

          {/* Finance & Insights */}
          <section style={cardStyle}>
            <div style={headerStyle}>📊 PERFORMANCE</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ background: "rgba(255,255,255,0.03)", padding: "20px", borderRadius: "15px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <span style={{ fontSize: "14px", opacity: 0.6 }}>Budget Utilization</span>
                  <span style={{ fontSize: "14px", fontWeight: "bold", color: budgetColor }}>{budgetProgress.toFixed(1)}%</span>
                </div>
                <div style={{ width: "100%", height: "12px", background: "rgba(255,255,255,0.05)", borderRadius: "10px", overflow: "hidden", marginBottom: "15px" }}>
                  <div style={{ width: `${budgetProgress}%`, height: "100%", background: budgetColor, transition: "width 0.8s ease" }}></div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <p style={{ margin: 0, opacity: 0.5, fontSize: "11px" }}>REMAINING</p>
                    <p style={{ margin: 0, fontWeight: "bold", color: "#10b981" }}>${(budget - spent).toLocaleString()}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ margin: 0, opacity: 0.5, fontSize: "11px" }}>TOTAL BUDGET</p>
                    <p style={{ margin: 0, fontWeight: "bold" }}>${budget.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div style={{ background: "rgba(239, 68, 68, 0.05)", padding: "20px", borderRadius: "15px", border: "1px solid rgba(239, 68, 68, 0.2)" }}>
                <p style={{ margin: "0 0 10px 0", fontSize: "14px", fontWeight: "bold", color: "#ef4444" }}>🚑 EMERGENCY PROTOCOL</p>
                <button 
                  onClick={triggerEmergency}
                  disabled={emergencyActive}
                  style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "#ef4444", color: "white", border: "none", fontWeight: "bold", cursor: "pointer", opacity: emergencyActive ? 0.5 : 1 }}
                >
                  {emergencyActive ? "PROTOCOL ACTIVE" : "TRIGGER EMERGENCY"}
                </button>
              </div>

              <div style={{ background: "rgba(139, 92, 246, 0.05)", padding: "20px", borderRadius: "15px", border: "1px solid rgba(139, 92, 246, 0.2)" }}>
                <p style={{ margin: "0 0 10px 0", fontSize: "14px", fontWeight: "bold", color: "#a78bfa" }}>🧠 PROACTIVE INSIGHT</p>
                <p style={{ margin: 0, fontSize: "13px", opacity: 0.8, lineHeight: "1.5" }}>
                  Based on current <span style={{ color: budgetColor, fontWeight: "bold" }}>{crowdLevel}</span> crowd patterns and <span style={{ color: theme.accent, fontWeight: "bold" }}>{taskProgress.toFixed(0)}%</span> task completion, we suggest increasing staff near Gate B.
                </p>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
