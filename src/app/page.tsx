"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const cardStyle = {
    padding: "30px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    cursor: "pointer",
    transition: "transform 0.2s, background 0.2s",
    textAlign: "center" as const
  };

  const handleHover = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.background = "rgba(255,255,255,0.1)";
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
  };

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      <div style={{ maxWidth: "1200px", width: "100%", textAlign: "center" }}>
        <h1 style={{ fontSize: "48px", marginBottom: "10px" }}>PulseArena</h1>
        <p style={{ opacity: 0.6, marginBottom: "40px" }}>Your Smart Event Assistant</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}>
          <div 
            onClick={() => router.push("/attendee")} 
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
            style={cardStyle}
          >
            <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>🎟 Attendee</h2>
            <p style={{ opacity: 0.7 }}>Smart Navigation & Services</p>
          </div>

          <div 
            onClick={() => router.push("/auth/manager")} 
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
            style={cardStyle}
          >
            <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>🧠 Manager</h2>
            <p style={{ opacity: 0.7 }}>Command & Control Center</p>
          </div>

          <div 
            onClick={() => router.push("/auth/worker")} 
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
            style={cardStyle}
          >
            <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>🛠 Worker</h2>
            <p style={{ opacity: 0.7 }}>Operations & Task Force</p>
          </div>
        </div>
      </div>
    </main>
  );
}
