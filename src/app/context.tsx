"use client";
import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { syncUpdate } from "../lib/realtime";

const EventContext = createContext<any>(null);

export function EventProvider({ children }: { children: React.ReactNode }) {
  const [eventType, setEventType] = useState("general");
  const [notes, setNotes] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, title: "Check Gate A", status: "pending" },
    { id: 2, title: "Food Setup", status: "pending" },
    { id: 3, title: "Security Briefing", status: "pending" }
  ]);
  const [vendors, setVendors] = useState([
    { name: "Caterer", contact: "1234567890", category: "food", status: "active" },
    { name: "SafeGuard", contact: "0987654321", category: "security", status: "active" }
  ]);
  const [crowdLevel, setCrowdLevel] = useState("medium");
  const [alerts, setAlerts] = useState<{ id: number; message: string }[]>([]);
  const [childSafetyActive, setChildSafetyActive] = useState(false);
  const [emergencyActive, setEmergencyActive] = useState(false);
  
  // Seating State
  const [seats, setSeats] = useState([
    { id: "A1", taken: false },
    { id: "A2", taken: true },
    { id: "B1", taken: false },
    { id: "B2", taken: false },
    { id: "C1", taken: true },
    { id: "C2", taken: false },
  ]);

  // Transport State
  const [rides, setRides] = useState<any[]>([]);

  // Real-time crowd simulation
  useEffect(() => {
    const levels = ["low", "medium", "high"];
    const interval = setInterval(() => {
      const random = levels[Math.floor(Math.random() * levels.length)];
      setCrowdLevel(random);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const addAlert = useCallback((message: string) => {
    const id = Date.now();
    setAlerts((prev) => [...prev, { id, message }]);
    syncUpdate("alert", message);
    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== id));
    }, 5000);
  }, []);

  const triggerEmergency = useCallback(() => {
    setEmergencyActive(true);
    addAlert("CRITICAL EMERGENCY: ALL STAFF TO MEDICAL STATIONS");
    syncUpdate("emergency", "active");
    setTimeout(() => setEmergencyActive(false), 10000); // Reset after 10s
  }, [addAlert]);

  const updateTask = (id: number, status: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
    syncUpdate("task_update", { id, status });
  };

  const assignSeat = (id: string) => {
    setSeats(prev => prev.map(s => s.id === id ? { ...s, taken: true } : s));
    syncUpdate("seat_assigned", id);
    addAlert(`Seat ${id} successfully assigned.`);
  };

  const bookRide = () => {
    const newRide = {
      id: Date.now(),
      status: "arriving",
      driver: "John",
      eta: "5 mins"
    };
    setRides([newRide]);
    syncUpdate("ride_booked", newRide);
    addAlert("Ride booked! Driver John is arriving in 5 mins.");
  };

  const value = useMemo(() => ({
    eventType, setEventType,
    notes, setNotes,
    tasks, updateTask,
    vendors, setVendors,
    crowdLevel, setCrowdLevel,
    alerts, addAlert,
    childSafetyActive, setChildSafetyActive,
    emergencyActive, triggerEmergency,
    seats, assignSeat,
    rides, bookRide
  }), [eventType, notes, tasks, vendors, crowdLevel, alerts, addAlert, childSafetyActive, emergencyActive, triggerEmergency, seats, rides]);

  return (
    <EventContext.Provider value={value}>
      {children}
      
      {/* Global Alerts Overlay */}
      <div style={{ position: "fixed", top: "20px", left: "50%", transform: "translateX(-50%)", zIndex: 9999, display: "flex", flexDirection: "column", gap: "10px", width: "100%", maxWidth: "400px", padding: "0 20px" }}>
        {alerts.map((alert) => (
          <div key={alert.id} style={{
            background: "rgba(239, 68, 68, 0.9)",
            color: "white",
            padding: "15px 20px",
            borderRadius: "12px",
            backdropFilter: "blur(10px)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
            border: "1px solid rgba(255,255,255,0.1)",
            fontWeight: "bold",
            animation: "slideDown 0.3s ease-out"
          }}>
            🚨 {alert.message}
          </div>
        ))}
      </div>
      
      <style jsx global>{`
        @keyframes slideDown {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        button:active { transform: scale(0.95); }
        button:hover { filter: brightness(1.2); box-shadow: 0 0 15px rgba(255,255,255,0.1); }
        button { transition: all 0.2s ease; cursor: pointer; }
        .emergency-glow { animation: emergencyPulse 1.5s infinite; }
        @keyframes emergencyPulse {
          0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
          70% { box-shadow: 0 0 0 15px rgba(239, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
      `}</style>
    </EventContext.Provider>
  );
}

export const useEvent = () => useContext(EventContext);
