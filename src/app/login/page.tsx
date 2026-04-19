"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense } from "react";

function LoginContent() {
  const params = useSearchParams();
  const role = params.get("role");
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    if (role === "manager") router.push("/dashboard");
    else router.push("/worker");
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(0,0,0,0.3)",
    color: "white",
    boxSizing: "border-box" as const
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    background: "white",
    color: "black",
    fontWeight: "bold" as const,
    border: "none",
    cursor: "pointer"
  };

  return (
    <div style={{
      maxWidth: "400px",
      width: "100%",
      margin: "0 auto",
      padding: "40px",
      background: "rgba(255,255,255,0.05)",
      borderRadius: "16px",
      border: "1px solid rgba(255,255,255,0.1)",
      textAlign: "center"
    }}>
      <h2 style={{ marginBottom: "30px", fontSize: "28px" }}>
        {role === "manager" ? "Manager Login" : "Worker Login"}
      </h2>

      <div style={{ textAlign: "left" }}>
        <label style={{ display: "block", marginBottom: "5px", fontSize: "14px", opacity: 0.7 }}>Email</label>
        <input 
          placeholder="Email" 
          onChange={(e) => setEmail(e.target.value)} 
          style={inputStyle} 
        />
        
        <label style={{ display: "block", marginBottom: "5px", fontSize: "14px", opacity: 0.7 }}>Password</label>
        <input 
          placeholder="Password" 
          type="password" 
          onChange={(e) => setPassword(e.target.value)} 
          style={inputStyle} 
        />

        <button onClick={login} style={buttonStyle}>Login</button>
      </div>

      <button 
        onClick={() => router.push("/")} 
        style={{ 
          background: "none", 
          border: "none", 
          color: "white", 
          opacity: 0.5, 
          marginTop: "20px", 
          cursor: "pointer" 
        }}
      >
        Go Back
      </button>
    </div>
  );
}

export default function Login() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      <Suspense fallback={<div style={{ color: "white" }}>Loading...</div>}>
        <LoginContent />
      </Suspense>
    </main>
  );
}
