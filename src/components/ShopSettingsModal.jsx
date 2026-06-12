import React, { useState, useEffect } from "react";
import { useApp } from "../AppContext";

export default function ShopSettingsModal({ isOpen, onClose }) {
  const { currentShop, updateShop, user } = useApp();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [gstin, setGstin] = useState("");
  const [members, setMembers] = useState([]);
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (currentShop) {
      setName(currentShop.name || "");
      setAddress(currentShop.address || "");
      setPhone(currentShop.phone || "");
      setGstin(currentShop.gstin || "");
      setMembers(currentShop.members || []);
    }
  }, [currentShop, isOpen]);

  if (!isOpen || !currentShop) return null;

  const handleAddMember = (e) => {
    e.preventDefault();
    const email = newMemberEmail.trim().toLowerCase();
    if (!email) return;
    
    // Simple email regex validation
    if (!/\S+@\S+\.\S+/.test(email)) {
      return setError("Invalid email format.");
    }
    
    if (members.includes(email)) {
      return setError("User is already a member of this shop.");
    }

    setMembers([...members, email]);
    setNewMemberEmail("");
    setError("");
  };

  const handleRemoveMember = (emailToRemove) => {
    if (emailToRemove === currentShop.ownerId || emailToRemove === user.email) {
      return setError("You cannot remove yourself or the store owner.");
    }
    setMembers(members.filter(email => email !== emailToRemove));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) return setError("Shop name is required.");

    setSaving(true);
    setError("");
    try {
      await updateShop(currentShop.id, {
        name,
        address,
        phone,
        gstin,
        members
      });
      onClose();
    } catch (err) {
      console.error(err);
      setError("Failed to update settings: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" style={{ display: "flex", background: "rgba(0, 0, 0, 0.45)", backdropFilter: "blur(4px)" }}>
      <div className="modal-content form-modal" style={{ animation: "modalBounceIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)" }}>
        <div className="modal-stripe" />
        <h2>Shop Settings</h2>

        <form onSubmit={handleSubmit} className="login-form" style={{ marginTop: "10px" }}>
          <div className="form-group">
            <label>SHOP NAME *</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Vijayapathi Traders"
              required
            />
          </div>

          <div className="form-group">
            <label>STORE ADDRESS</label>
            <input
              type="text"
              value={address}
              onChange={e => setAddress(e.target.value)}
              placeholder="e.g. 100 Main Bazaar, Tamil Nadu"
            />
          </div>

          <div className="form-grid" style={{ marginBottom: "10px" }}>
            <div className="form-group">
              <label>CONTACT PHONE</label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="e.g. +91 98765 43210"
              />
            </div>
            <div className="form-group">
              <label>STORE GSTIN</label>
              <input
                type="text"
                value={gstin}
                onChange={e => setGstin(e.target.value?.toUpperCase())}
                placeholder="33AAAAA1111A1Z1"
              />
            </div>
          </div>

          {/* Member Management Section */}
          <div style={{ borderTop: "1.5px solid #eee", paddingTop: "14px", marginTop: "14px", marginBottom: "14px" }}>
            <label style={{ fontSize: "11px", fontWeight: "700", color: "#888", letterSpacing: "0.5px" }}>COLLABORATORS & STAFF</label>
            
            {/* List members */}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", margin: "8px 0" }}>
              {members.map(email => (
                <div key={email} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f5f5f4", padding: "6px 10px", borderRadius: "5px", fontSize: "12px", border: "1px solid #e7e5e4" }}>
                  <span style={{ fontWeight: "600", color: "#1c1917" }}>{email}</span>
                  {email !== user.email && email !== currentShop.ownerId ? (
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(email)}
                      style={{ background: "none", border: "none", color: "#e74c3c", cursor: "pointer", fontSize: "14px", padding: 0 }}
                      title="Remove Collaborator"
                    >
                      ✕
                    </button>
                  ) : (
                    <span style={{ fontSize: "10px", color: "#888", fontWeight: "bold" }}>
                      {email === currentShop.ownerId ? "OWNER" : "YOU"}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Add new member form */}
            <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
              <input
                type="email"
                value={newMemberEmail}
                onChange={e => setNewMemberEmail(e.target.value)}
                placeholder="Enter collaborator email..."
                style={{ flex: 1, padding: "8px 10px", fontSize: "12px", border: "1.5px solid #e7e5e4", borderRadius: "5px" }}
              />
              <button
                type="button"
                onClick={handleAddMember}
                className="btn-primary"
                style={{ padding: "8px 15px", fontSize: "12px" }}
              >
                + ADD
              </button>
            </div>
          </div>

          {error && <div className="error-msg" style={{ marginBottom: "12px" }}>{error}</div>}

          <div className="modal-btns">
            <button type="button" onClick={onClose} className="btn-secondary" disabled={saving}>
              CANCEL
            </button>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? "SAVING..." : "SAVE SETTINGS"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
