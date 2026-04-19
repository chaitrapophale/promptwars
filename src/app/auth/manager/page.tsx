"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ManagerLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    // Validation simulation
    router.push("/dashboard");
  };

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "black", padding: "20px" }}>
      <div style={{
        width: "100%",
        maxWidth: "400px",
        padding: "40px",
        borderRadius: "24px",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(20px)",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "30px" }}>Manager Login</h1>
        
        {error && <p style={{ color: "#ef4444", fontSize: "14px", marginBottom: "20px" }}>{error}</p>}
        
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <input 
            type="email" 
            placeholder="Manager Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "12px", borderRadius: "12px", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", color: "white" }}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: "12px", borderRadius: "12px", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", color: "white" }}
          />
          <button type="submit" style={{ padding: "12px", borderRadius: "12px", background: "white", color: "black", border: "none", fontWeight: "bold", cursor: "pointer" }}>
            Sign In
          </button>
        </form>
        
        <button 
          onClick={() => router.push("/")}
          style={{ marginTop: "20px", background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: "14px" }}
        >
          ← Back
        </button>
      </div>
    </main>
  );
}
