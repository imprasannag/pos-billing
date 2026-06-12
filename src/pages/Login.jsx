import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../AppContext";

export default function Login() {
  const { login, register } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@shop.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return setError("Please fill in email and password to register.");
    }
    setError("");
    setLoading(true);
    try {
      await register(email, password);
      navigate("/");
    } catch (err) {
      setError("Registration failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left" style={{ justifyContent: "center", alignItems: "center" }}>
        <div className="login-tagline-section" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", flex: 1 }}>
          <img 
            src="/orginx-logo.png" 
            alt="OrginX Logo" 
            style={{ 
              height: "85px", 
              borderRadius: "12px", 
              border: "2.5px solid rgba(255, 255, 255, 0.35)", 
              background: "#fff", 
              padding: "6px 14px", 
              boxShadow: "0 20px 40px -10px rgba(0,0,0,0.5)", 
              marginBottom: "35px" 
            }} 
          />
          <div className="login-sub" style={{ letterSpacing: "3px" }}>POINT OF SALE</div>
          <h1 className="login-headline" style={{ fontSize: "36px", fontWeight: "900", lineHeight: "1.2", marginBottom: "16px" }}>Built for the<br />shop floor.</h1>
          <p className="login-desc" style={{ maxWidth: "340px", margin: "0 auto", color: "rgba(255,255,255,0.7)" }}>
            Hardware, electrical, plumbing and sanitary — one tough system for inventory, billing and demand prediction.
          </p>
        </div>
        <div className="login-version" style={{ textAlign: "center", fontSize: "11px", letterSpacing: "1px", color: "rgba(255,255,255,0.45)", textShadow: "0 1px 2px rgba(0,0,0,0.3)" }}>
          developed by <strong style={{ color: "#3b82f6" }}>orginx.in</strong>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-container">
          <div className="welcome-text">WELCOME BACK</div>
          <h2 className="login-title">Sign in to your shop.</h2>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label>EMAIL OR PHONE</label>
              <input
                type="text"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@shop.com"
                required
              />
            </div>
            <div className="form-group">
              <label>PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            {error && <div className="error-msg">{error}</div>}
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn-signin" disabled={loading} style={{ flex: 1 }}>
                {loading ? "..." : "SIGN IN"}
              </button>
              <button type="button" onClick={handleRegister} className="btn-signin" disabled={loading} style={{ flex: 1, backgroundColor: '#333', color: '#fff' }}>
                REGISTER
              </button>
            </div>
          </form>

          <div className="demo-accounts">
            <div className="demo-label">DEMO ACCOUNTS</div>
            <div>admin@shop.com / admin1223</div>
            <div>staff@shop.com / staff123</div>
          </div>
        </div>
      </div>
    </div>
  );
}
