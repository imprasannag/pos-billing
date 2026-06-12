import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../AppContext";

export default function CreateShop() {
  const { createShop, logout } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [gstin, setGstin] = useState("");
  const [activationKey, setActivationKey] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) return setError("Shop name is required.");
    if (!activationKey) return setError("Activation Key is required.");

    const validKeys = ["ORGINX-2026", "ORGINX-DEMO", "ORGINX-ENTERPRISE", "ORGINX-ENTERPRISE-2026"];
    if (!validKeys.includes(activationKey.trim().toUpperCase())) {
      return setError("Invalid Activation Key. Please contact administrator/support for a valid key.");
    }
    
    setError("");
    setLoading(true);

    try {
      await createShop({ name, address, phone, gstin });
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Failed to create shop: " + err.message);
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="login-page">
      {/* Visual left column matching Login.jsx */}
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
          <div className="login-sub" style={{ letterSpacing: "3px" }}>ENTERPRISE PLATFORM</div>
          <h1 className="login-headline" style={{ fontSize: "36px", fontWeight: "900", lineHeight: "1.2", marginBottom: "16px" }}>Setup a new<br />shop floor.</h1>
          <p className="login-desc" style={{ maxWidth: "340px", margin: "0 auto", color: "rgba(255,255,255,0.7)" }}>
            Instantly spin up a secure, isolated billing environment for your business, complete with separate inventory, estimation engines, and tax bookkeeping.
          </p>
        </div>
        <div className="login-version" style={{ textAlign: "center", fontSize: "11px", letterSpacing: "1px", color: "rgba(255,255,255,0.45)", textShadow: "0 1px 2px rgba(0,0,0,0.3)" }}>
          developed by <strong style={{ color: "#3b82f6" }}>orginx.in</strong>
        </div>
      </div>

      {/* Right Column: Creation Form / Loader */}
      <div className="login-right">
        <div className="login-form-container" style={{ position: "relative" }}>
          {loading ? (
            <div className="migration-loading-overlay">
              <div className="loader" style={{ marginBottom: "20px" }} />
              <h3 style={{ margin: "0 0 10px 0", fontSize: "18px", fontWeight: "900" }}>Setting up your shop</h3>
              <p style={{ color: "#666", fontSize: "13px", margin: "0" }}>Initializing your store space and ledger systems...</p>
            </div>
          ) : (
            <>
              <div className="welcome-text">CREATE NEW SHOP</div>
              <h2 className="login-title">Register your store.</h2>

              <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                  <label>SHOP NAME *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Metro Hardware & Electricals"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>ADDRESS</label>
                  <input
                    type="text"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    placeholder="e.g. 123 Main St, Chennai"
                  />
                </div>

                <div className="form-group-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div className="form-group">
                    <label>PHONE</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                    />
                  </div>
                  <div className="form-group">
                    <label>GSTIN</label>
                    <input
                      type="text"
                      value={gstin}
                      onChange={e => setGstin(e.target.value?.toUpperCase())}
                      placeholder="33AAAAA1111A1Z1"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>ENTERPRISE ACTIVATION KEY *</label>
                  <input
                    type="text"
                    value={activationKey}
                    onChange={e => setActivationKey(e.target.value)}
                    placeholder="ORGINX-XXXX-XXXX"
                    required
                    style={{ border: "1.5px solid #2563eb", background: "rgba(37, 99, 235, 0.02)" }}
                  />
                </div>

                {error && <div className="error-msg">{error}</div>}

                <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                  <button type="submit" className="btn-signin" style={{ flex: 2 }}>
                    INITIALIZE SHOP
                  </button>
                  <button type="button" onClick={handleLogout} className="btn-signin" style={{ flex: 1, backgroundColor: "#e74c3c" }}>
                    LOGOUT
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
