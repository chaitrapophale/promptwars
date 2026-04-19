"use client";
import { useRouter } from "next/navigation";

import { useEvent } from "../context";

export default function Worker() {
  const router = useRouter();
  const { tasks, updateTask, emergencyActive } = useEvent();

  const cardStyle = {
    padding: "24px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    marginBottom: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease"
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "black" }}>
      <main style={{ maxWidth: "800px", width: "100%", margin: "0 auto", padding: "40px" }}>
        {/* Emergency Alert */}
        {emergencyActive && (
          <div style={{ background: "#ef4444", color: "white", padding: "15px 25px", borderRadius: "15px", marginBottom: "30px", fontWeight: "bold", textAlign: "center", animation: "pulse 1s infinite" }}>
            🚨 EMERGENCY PROTOCOL ACTIVE - REPORT TO STATIONS
          </div>
        )}

        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
          <div>
            <h1 style={{ fontSize: "36px", fontWeight: "800", margin: 0 }}>Worker Hub</h1>
            <p style={{ margin: "5px 0 0 0", opacity: 0.5 }}>Active Shift: Alex Rivera</p>
          </div>
          <button 
            onClick={() => router.push("/")}
            style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "white", padding: "10px 20px", borderRadius: "12px", cursor: "pointer", fontWeight: "bold" }}
          >
            Logout
          </button>
        </header>

        <section>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px", opacity: 0.8 }}>Assigned Tasks</h2>
          
          {tasks.map((t: any, i: number) => (
            <div key={i} style={{ 
              ...cardStyle, 
              opacity: t.status === "done" ? 0.4 : 1,
              borderLeft: t.status === "done" ? "4px solid #10b981" : "4px solid #f59e0b"
            }}>
              <div>
                <p style={{ margin: 0, fontSize: "18px", fontWeight: "bold", textDecoration: t.status === "done" ? "line-through" : "none" }}>{t.title}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "8px" }}>
                  <span style={{ fontSize: "12px", padding: "4px 8px", background: "rgba(255,255,255,0.1)", borderRadius: "6px", textTransform: "uppercase" }}>
                    {t.status}
                  </span>
                  {t.status === "done" && <span style={{ color: "#10b981", fontSize: "12px", fontWeight: "bold" }}>✓ COMPLETED</span>}
                </div>
              </div>
              {t.status === "pending" && (
                <button 
                  onClick={() => updateTask(t.id, "done")}
                  style={{
                    padding: "12px 24px",
                    borderRadius: "14px",
                    background: "#10b981",
                    color: "white",
                    border: "none",
                    fontWeight: "bold",
                    cursor: "pointer",
                    boxShadow: "0 5px 15px rgba(16, 185, 129, 0.2)"
                  }}
                >
                  Mark Complete
                </button>
              )}
            </div>
          ))}
        </section>

        {/* Footer Status */}
        <div style={{ marginTop: "60px", padding: "30px", background: "rgba(255,255,255,0.02)", borderRadius: "24px", textAlign: "center", border: "1px solid rgba(255,255,255,0.05)" }}>
          <p style={{ margin: 0, fontSize: "14px", opacity: 0.5, letterSpacing: "1px" }}>SYSTEM CONNECTED • REAL-TIME SYNC ACTIVE</p>
        </div>
      </main>
    </div>
  );
}
