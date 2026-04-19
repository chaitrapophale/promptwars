"use client";
import { useRouter } from "next/navigation";

import { useEffect, useRef, useState } from "react";
import { loadGoogleMaps } from "@/lib/googleMaps";
import { useEvent } from "../context";

function FeatureCard({ title, icon, onClick }: { title: string; icon: string; onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      style={{
        padding: "24px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        textAlign: "center",
        cursor: "pointer",
        transition: "all 0.3s ease",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px"
      }} 
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.background = "rgba(255,255,255,0.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.background = "rgba(255,255,255,0.05)";
      }}
    >
      <span style={{ fontSize: "32px" }}>{icon}</span>
      <p style={{ margin: 0, fontWeight: "bold", fontSize: "16px" }}>{title}</p>
    </div>
  );
}

function FoodPanel() {
  return (
    <div style={{ animation: "fadeIn 0.5s ease" }}>
      <p style={{ opacity: 0.8, marginBottom: "15px" }}>Popular stalls near your section:</p>
      <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
        {["🍕 Pizza Zone (Low crowd)", "🥤 Drinks Corner (Gate A)", "🍔 Fast Food Hub (Floor 1)"].map((item, i) => (
          <li key={i} style={{ padding: "12px", background: "rgba(255,255,255,0.05)", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.05)" }}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ParkingPanel() {
  return (
    <div style={{ animation: "fadeIn 0.5s ease" }}>
      <p style={{ opacity: 0.8, marginBottom: "15px" }}>Current availability:</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
        <div style={{ padding: "15px", background: "rgba(16, 185, 129, 0.1)", borderRadius: "12px", border: "1px solid rgba(16, 185, 129, 0.2)" }}>
          <p style={{ margin: 0, fontSize: "12px", opacity: 0.6 }}>GATE A</p>
          <p style={{ margin: "5px 0 0 0", fontSize: "18px", fontWeight: "bold" }}>20 spots</p>
        </div>
        <div style={{ padding: "15px", background: "rgba(239, 68, 68, 0.1)", borderRadius: "12px", border: "1px solid rgba(239, 68, 68, 0.2)" }}>
          <p style={{ margin: 0, fontSize: "12px", opacity: 0.6 }}>GATE B</p>
          <p style={{ margin: "5px 0 0 0", fontSize: "18px", fontWeight: "bold" }}>FULL</p>
        </div>
      </div>
    </div>
  );
}

function MedicalPanel() {
  return (
    <div style={{ animation: "fadeIn 0.5s ease" }}>
      <p style={{ opacity: 0.8, marginBottom: "15px" }}>Medical assistance is stationed at Gate C and Floor 1 East.</p>
      <button style={{ width: "100%", padding: "15px", background: "#ef4444", color: "white", border: "none", borderRadius: "12px", fontWeight: "bold", cursor: "pointer", boxShadow: "0 10px 20px rgba(239, 68, 68, 0.2)" }}>
        🚨 REQUEST IMMEDIATE HELP
      </button>
    </div>
  );
}

function WashroomPanel() {
  return (
    <div style={{ animation: "fadeIn 0.5s ease" }}>
      <p style={{ opacity: 0.8 }}>Nearest facilities:</p>
      <p style={{ fontSize: "18px", fontWeight: "bold", margin: "10px 0" }}>🚻 Floor 1, Near Gate B (Cleaned 5m ago)</p>
      <p style={{ fontSize: "14px", opacity: 0.6 }}>Alternative: Floor 2, Section D (Low traffic)</p>
    </div>
  );
}

function SeatPanel() {
  return (
    <div style={{ animation: "fadeIn 0.5s ease" }}>
      <div style={{ background: "rgba(129, 140, 248, 0.1)", padding: "20px", borderRadius: "15px", border: "1px solid rgba(129, 140, 248, 0.2)" }}>
        <p style={{ margin: 0, opacity: 0.6, fontSize: "14px" }}>YOUR ASSIGNED SEAT</p>
        <p style={{ margin: "10px 0 0 0", fontSize: "32px", fontWeight: "800" }}>SECTION A, ROW 2</p>
        <p style={{ margin: "5px 0 0 0", fontSize: "14px", opacity: 0.8 }}>Use Gate A entrance for the shortest path.</p>
      </div>
    </div>
  );
}

function ExitPanel({ crowdLevel }: { crowdLevel: string }) {
  return (
    <div style={{ animation: "fadeIn 0.5s ease" }}>
      <p style={{ opacity: 0.8 }}>Recommended exit route:</p>
      <p style={{ fontSize: "20px", fontWeight: "bold", margin: "10px 0", color: "#10b981" }}>🚪 GATE C (Fastest Clearance)</p>
      <p style={{ fontSize: "14px", opacity: 0.6 }}>
        {crowdLevel === "high" ? "Gate A is currently congested. Avoid main hall." : "All exits are operating normally."}
      </p>
    </div>
  );
}

export default function Attendee() {
  const router = useRouter();
  const mapRef = useRef(null);

  const { 
    eventType, crowdLevel, addAlert, 
    seats, assignSeat, 
    rides, bookRide, 
    childSafetyActive, emergencyActive 
  } = useEvent();
  
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [navStep, setNavStep] = useState(2); // 0: Entry, 1: Gate, 2: Floor, 3: Section, 4: Seat
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  useEffect(() => {
    loadGoogleMaps().then(() => {
      if (window.google && mapRef.current) {
        new window.google.maps.Map(mapRef.current, {
          center: { lat: 19.0760, lng: 72.8777 },
          zoom: 14,
        });
      }
    });
  }, []);

  const getAIResponse = (val: string) => {
    const lowInput = val.toLowerCase();
    const isConcert = eventType === "energetic";
    const isWedding = eventType === "wedding";
    
    let base = "";
    if (isWedding) base = "Best wishes! ";
    if (isConcert) base = "Let's rock! ";

    if (crowdLevel === "high") {
      if (lowInput.includes("exit") || lowInput.includes("gate")) {
        return "Warning: High crowd at Gate A. We recommend staying in your section or using Gate C.";
      }
    }

    if (lowInput.includes("seat") || activeFeature === "seat") return `${base}You're seated in Section A near the center stage. Check the Seating Grid below!`;
    if (lowInput.includes("food") || activeFeature === "food") return "Food court is on Floor 1. Pizza Zone is currently less crowded.";
    if (lowInput.includes("parking") || activeFeature === "parking") return "Parking Gate A has 20 spots left. Gate B is currently full.";
    if (lowInput.includes("medical") || activeFeature === "medical") return "Medical assistance is at Gate C. Do you need me to alert staff?";
    if (lowInput.includes("crowd")) return `The crowd level is ${crowdLevel}. Avoid Gate B.`;
    if (lowInput.includes("ride")) return rides.length > 0 ? `Your driver ${rides[0].driver} is ${rides[0].status}.` : "You can book a ride in the Transport Hub.";
    
    return "I can help with navigation, seating, or booking rides!";
  };

  const handleChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input) return;
    const userMsg = { role: "user", text: input };
    const aiResponse = getAIResponse(input);
    setMessages([...messages, userMsg, { role: "ai", text: aiResponse }]);
    setInput("");
  };

  // Personality Styles
  const getTheme = () => {
    if (eventType === "wedding") return { accent: "#fbcfe8", bg: "rgba(255, 192, 203, 0.05)", text: "Romantic & Soft" };
    if (eventType === "energetic") return { accent: "#22d3ee", bg: "rgba(34, 211, 238, 0.05)", text: "Neon & Vibrant" };
    return { accent: "#818cf8", bg: "rgba(129, 140, 248, 0.05)", text: "Minimal & Professional" };
  };
  const theme = getTheme();

  const cardStyle = {
    padding: "24px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    border: `1px solid rgba(255,255,255,0.1)`,
    backdropFilter: "blur(10px)",
  };

  const crowdColor = crowdLevel === "high" ? "#ef4444" : crowdLevel === "medium" ? "#f59e0b" : "#10b981";

  return (
    <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px", minHeight: "100vh" }}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }
        .emergency-glow {
          box-shadow: 0 0 20px rgba(239, 68, 68, 0.4);
          animation: pulse 2s infinite;
        }
      `}</style>
      {/* Alert Banner */}
      {crowdLevel === "high" && (
        <div style={{ background: "#ef4444", color: "white", padding: "10px 20px", borderRadius: "12px", marginBottom: "20px", fontWeight: "bold", textAlign: "center", boxShadow: "0 0 20px rgba(239, 68, 68, 0.3)" }}>
          ⚠️ High crowd detected. Please follow alternate routes to avoid bottlenecks.
        </div>
      )}

      {/* Header */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <div>
          <h1 style={{ fontSize: "40px", fontWeight: "800", margin: 0, color: theme.accent }}>PulseArena</h1>
          <p style={{ margin: "5px 0 0 0", opacity: 0.6 }}>{theme.text} Experience</p>
        </div>
        <button 
          onClick={() => router.push("/")}
          style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "white", padding: "10px 20px", borderRadius: "12px", cursor: "pointer", fontWeight: "bold" }}
        >
          Exit App
        </button>
      </header>

      {/* Navigation Progress Tracker */}
      <div style={{ ...cardStyle, marginBottom: "30px", display: "flex", justifyContent: "space-between", padding: "15px 30px" }}>
        {["Entry", "Gate", "Floor", "Section", "Seat"].map((step, i) => (
          <div key={i} style={{ textAlign: "center", position: "relative", flex: 1 }}>
            <div style={{ 
              width: "30px", height: "30px", borderRadius: "50%", 
              background: i <= navStep ? theme.accent : "rgba(255,255,255,0.1)", 
              color: i <= navStep ? "black" : "white",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 8px auto", fontWeight: "bold", fontSize: "12px",
              boxShadow: i === navStep ? `0 0 15px ${theme.accent}` : "none"
            }}>
              {i < navStep ? "✓" : i + 1}
            </div>
            <span style={{ fontSize: "10px", opacity: i <= navStep ? 1 : 0.4, fontWeight: "bold", textTransform: "uppercase" }}>{step}</span>
            {i < 4 && <div style={{ position: "absolute", top: "15px", left: "calc(50% + 20px)", width: "calc(100% - 40px)", height: "2px", background: i < navStep ? theme.accent : "rgba(255,255,255,0.1)" }}></div>}
          </div>
        ))}
      </div>

      {/* Map Box */}
      <div style={{ position: "relative", marginBottom: "30px" }}>
        <div 
          ref={mapRef} 
          style={{ height: "450px", borderRadius: "24px", border: emergencyActive ? "2px solid #ef4444" : "1px solid rgba(255,255,255,0.1)", overflow: "hidden" }} 
          className={emergencyActive ? "emergency-glow" : ""}
        />
        {/* Map Overlay Labels */}
        <div style={{ position: "absolute", top: "40px", left: "60px", padding: "6px 12px", background: "white", color: "black", borderRadius: "8px", fontSize: "12px", fontWeight: "bold", boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }}>Gate A</div>
        <div style={{ position: "absolute", bottom: "100px", right: "120px", padding: "6px 12px", background: "#ef4444", color: "white", borderRadius: "8px", fontSize: "12px", fontWeight: "bold", boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }}>Food Zone</div>
        
        <div style={{ position: "absolute", top: "20px", right: "20px", display: "flex", gap: "10px" }}>
          {childSafetyActive && <div style={{ padding: "8px 15px", borderRadius: "20px", background: "#10b981", color: "white", fontSize: "12px", fontWeight: "bold", display: "flex", alignItems: "center", gap: "8px" }}>👶 CHILD CARE ACTIVE</div>}
          <div style={{ background: "rgba(0,0,0,0.6)", padding: "8px 15px", borderRadius: "20px", fontSize: "12px", border: `1px solid ${crowdColor}`, color: crowdColor, fontWeight: "bold", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: crowdColor, display: "inline-block" }}></span>
            Crowd: {crowdLevel.toUpperCase()}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
        {/* Seating Grid */}
        <section>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px", opacity: 0.8 }}>Smart Seating</h2>
          <div style={{ ...cardStyle, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
            {seats.map((s: any) => (
              <button 
                key={s.id}
                onClick={() => !s.taken && assignSeat(s.id)}
                style={{
                  padding: "15px",
                  borderRadius: "12px",
                  background: s.taken ? "rgba(239, 68, 68, 0.2)" : "rgba(16, 185, 129, 0.1)",
                  border: `1px solid ${s.taken ? "#ef444444" : "#10b98144"}`,
                  color: s.taken ? "#ef4444" : "#10b981",
                  fontWeight: "bold",
                  cursor: s.taken ? "default" : "pointer",
                  transition: "all 0.2s"
                }}
              >
                {s.id} {s.taken ? "●" : "○"}
              </button>
            ))}
          </div>

          <h2 style={{ fontSize: "20px", fontWeight: "bold", margin: "30px 0 20px 0", opacity: 0.8 }}>Venue Services</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "15px" }}>
            <FeatureCard title="Find Seat" icon="💺" onClick={() => { setActiveFeature("seat"); setMessages([...messages, { role: "ai", text: "You're in Section A, Row 2. Follow the blue path on the map!" }]); }} />
            <FeatureCard title="Food" icon="🍔" onClick={() => { setActiveFeature("food"); setMessages([...messages, { role: "ai", text: "Pizza Zone has the lowest wait time right now. It's near Gate A." }]); }} />
            <FeatureCard title="Washroom" icon="🚻" onClick={() => { setActiveFeature("washroom"); setMessages([...messages, { role: "ai", text: "The nearest washroom is at Floor 1, Gate B. It was recently cleaned." }]); }} />
            <FeatureCard title="Parking" icon="🅿️" onClick={() => { setActiveFeature("parking"); setMessages([...messages, { role: "ai", text: "Gate A parking is 80% full. I recommend heading there now if you're arriving." }]); }} />
            <FeatureCard title="Medical" icon="🏥" onClick={() => { setActiveFeature("medical"); setMessages([...messages, { role: "ai", text: "Medical staff are ready at Gate C. Would you like me to share your location with them?" }]); }} />
            <FeatureCard title="Exit" icon="🚪" onClick={() => { setActiveFeature("exit"); setMessages([...messages, { role: "ai", text: "Gate C is the clear path. Gate A is seeing high congestion." }]); }} />
          </div>

          {activeFeature && (
            <div style={{ 
              marginTop: "24px", 
              padding: "24px", 
              borderRadius: "20px", 
              background: "rgba(255,255,255,0.08)", 
              border: `1px solid ${theme.accent}44`,
              position: "relative",
              animation: "slideUp 0.4s ease-out"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <h2 style={{ fontSize: "20px", fontWeight: "bold", margin: 0, textTransform: "capitalize" }}>{activeFeature} Details</h2>
                <button 
                  onClick={() => setActiveFeature(null)}
                  style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "white", width: "30px", height: "30px", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                >✕</button>
              </div>
              
              {activeFeature === "food" && <FoodPanel />}
              {activeFeature === "parking" && <ParkingPanel />}
              {activeFeature === "medical" && <MedicalPanel />}
              {activeFeature === "washroom" && <WashroomPanel />}
              {activeFeature === "seat" && <SeatPanel />}
              {activeFeature === "exit" && <ExitPanel crowdLevel={crowdLevel} />}
            </div>
          )}
        </section>

        {/* Smart Suggestions & Transport */}
        <section>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px", opacity: 0.8 }}>Live Recommendations</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <div style={{ ...cardStyle, borderLeft: `6px solid ${crowdColor}`, background: emergencyActive ? "rgba(239, 68, 68, 0.1)" : "rgba(255,255,255,0.05)" }}>
              <p style={{ margin: 0, fontWeight: "bold", fontSize: "16px" }}>{emergencyActive ? "🚨 EMERGENCY ALERT" : "✨ Smart Routing"}</p>
              <p style={{ margin: "8px 0 0 0", fontSize: "14px", opacity: 0.6 }}>
                {emergencyActive ? "All staff and attendees to the nearest safe zone. Medical priority active." : 
                 (crowdLevel === "high" ? "Gate B is congested. Use Gate A for 12m faster exit." : "All gates are clear. Main exit is recommended.")}
              </p>
            </div>
            
            <div style={{ ...cardStyle, background: theme.bg, border: `1px solid ${theme.accent}33` }}>
              <h3 style={{ fontSize: "14px", margin: "0 0 12px 0", opacity: 0.5, color: theme.accent }}>TRANSPORT HUB</h3>
              {rides.length > 0 ? (
                <div style={{ background: "rgba(255,255,255,0.05)", padding: "15px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                    <span style={{ fontWeight: "bold" }}>Driver: {rides[0].driver}</span>
                    <span style={{ color: "#10b981", fontSize: "12px", fontWeight: "bold" }}>{rides[0].status.toUpperCase()}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: "14px", opacity: 0.6 }}>Estimated Arrival: {rides[0].eta}</p>
                </div>
              ) : (
                <div style={{ display: "flex", gap: "12px" }}>
                  <button onClick={bookRide} style={{ flex: 1, padding: "12px", borderRadius: "12px", background: "white", color: "black", border: "none", fontWeight: "bold" }}>Book Ride</button>
                  <button style={{ flex: 1, padding: "12px", borderRadius: "12px", background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.1)", fontWeight: "bold" }}>Track Status</button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* AI Assistant UI */}
      {chatOpen && (
        <div style={{
          position: "fixed",
          bottom: "120px",
          right: "40px",
          width: "350px",
          height: "450px",
          background: "#09090b",
          border: `1px solid ${theme.accent}33`,
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
          zIndex: 1000,
          overflow: "hidden"
        }}>
          <div style={{ padding: "20px", background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#10b981" }}></div>
              <span style={{ fontWeight: "bold" }}>AI Event Assistant</span>
            </div>
            <button onClick={() => setChatOpen(false)} style={{ background: "none", border: "none", color: "white", cursor: "pointer", fontSize: "18px" }}>✕</button>
          </div>
          <div style={{ flex: 1, padding: "20px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
            {messages.length === 0 && (
              <div style={{ textAlign: "center", marginTop: "100px", opacity: 0.4 }}>
                <div style={{ fontSize: "40px", marginBottom: "15px" }}>✨</div>
                <p style={{ fontSize: "14px" }}>Ask me about seating, food, or exit routes!</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} style={{ 
                alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                background: m.role === "user" ? theme.accent : "rgba(255,255,255,0.07)",
                color: m.role === "user" ? "black" : "white",
                padding: "12px 16px",
                borderRadius: "16px",
                maxWidth: "85%",
                fontSize: "14px",
                fontWeight: "500",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
              }}>
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleChat} style={{ padding: "20px", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", gap: "10px" }}>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", padding: "12px", borderRadius: "12px", outline: "none" }}
            />
            <button type="submit" style={{ background: theme.accent, color: "black", border: "none", width: "45px", height: "45px", borderRadius: "12px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center" }}>→</button>
          </form>
        </div>
      )}

      {/* AI Button */}
      <button 
        onClick={() => setChatOpen(!chatOpen)}
        style={{
          position: "fixed",
          bottom: "40px",
          right: "40px",
          width: "70px",
          height: "70px",
          borderRadius: "24px",
          background: theme.accent,
          color: "black",
          fontSize: "28px",
          border: "none",
          boxShadow: `0 10px 25px ${theme.accent}4d`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}
      >
        {chatOpen ? "✕" : "✨"}
      </button>
    </main>
  );
}
