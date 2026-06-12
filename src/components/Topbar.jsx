import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../AppContext";
import ShopSettingsModal from "./ShopSettingsModal";

const NAV = [
  { path: "/", label: "DASHBOARD", icon: "⊞" },
  { path: "/daybook", label: "DAYBOOK", icon: "📖" },
  { path: "/billing", label: "POS BILLING", icon: "🛒" },
  { path: "/estimations", label: "ESTIMATIONS", icon: "📑" },
  { path: "/inventory", label: "INVENTORY", icon: "📦" },
  { path: "/barcode-db", label: "BARCODE DATABASE", icon: "🏷️" },
  { path: "/analytics", label: "ANALYTICS", icon: "📊" },
  { path: "/demand", label: "DEMAND", icon: "📈" },
  { path: "/expenses", label: "EXPENSES", icon: "💰" },
  { path: "/purchases", label: "PURCHASES", icon: "📥" },
  { path: "/creditbook", label: "CREDIT BOOK", icon: "📓" },
  { path: "/referral-ledger", label: "COMMISSION BOOK", icon: "💸" },
  { path: "/suppliers", label: "SUPPLIERS", icon: "🚚" },
  { path: "/contacts", label: "DIRECTORY", icon: "👥" },
  { path: "/tax-helper", label: "TAX LEDGER", icon: "🧾" },
  { path: "/p-and-l", label: "P&L SHEET", icon: "💼" },
];

const STAFF_NAV = [
  { path: "/billing", label: "POS BILLING", icon: "🛒" },
  { path: "/barcode-db", label: "BARCODE DATABASE", icon: "🏷️" },
];

export default function Topbar() {
  const { user, userRole, logout, offlineSales, shops, currentShop, selectShop } = useApp();
  const navigate = useNavigate();
  const navItems = userRole === "staff" ? STAFF_NAV : NAV;

  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="topbar">
      <div className="topbar-header" style={{ padding: "6px 0" }}>
        {/* Custom Shop Selector Dropdown */}
        <div className="topbar-logo-section" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {shopDropdownOpen && <div className="dropdown-backdrop" onClick={() => setShopDropdownOpen(false)} />}
          
          <div className="topbar-shop-selector" style={{ position: "relative" }}>
            <div 
              className="topbar-shop-btn" 
              onClick={() => setShopDropdownOpen(!shopDropdownOpen)}
            >
              <span className="topbar-shop-icon">🏪</span>
              <span className="topbar-shop-name">{currentShop?.name || "Select Shop"}</span>
              <span style={{ fontSize: "10px", opacity: 0.7 }}>▼</span>
            </div>

            {shopDropdownOpen && (
              <div className="topbar-shop-dropdown">
                <div className="dropdown-section-label">YOUR STORES</div>
                {shops.map(s => (
                  <div 
                    key={s.id} 
                    className={`dropdown-item ${s.id === currentShop?.id ? "active" : ""}`}
                    onClick={() => {
                      selectShop(s.id);
                      setShopDropdownOpen(false);
                    }}
                  >
                    <span style={{ flex: 1 }}>{s.name}</span>
                    {s.id === currentShop?.id && <span style={{ fontSize: "12px", marginLeft: "10px" }}>✓</span>}
                  </div>
                ))}
                
                {userRole === "admin" && (
                  <>
                    <div className="dropdown-divider" />
                    <div 
                      className="dropdown-item action"
                      onClick={() => {
                        setSettingsOpen(true);
                        setShopDropdownOpen(false);
                      }}
                    >
                      ⚙️ Store Settings
                    </div>
                    <div 
                      className="dropdown-item action"
                      onClick={() => {
                        navigate("/create-shop");
                        setShopDropdownOpen(false);
                      }}
                    >
                      ➕ Register New Shop
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="topbar-actions">
          {offlineSales && offlineSales.length > 0 && (
            <div style={{ background: '#f8d7da', color: '#721c24', padding: '4px 10px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold' }} title="Waiting for internet sync">
              ⚠️ {offlineSales.length} OFFLINE
            </div>
          )}

          <div className="topbar-user">
            <span className="topbar-username">
              {user?.email?.split("@")[0]?.replace("admin", "Admin")?.replace("staff", "Staff User")}
            </span>
            <span className={`topbar-role ${userRole}`}>
              {userRole?.toUpperCase()}
            </span>
          </div>

          <button 
            className="topbar-btn"
            onClick={toggleTheme} 
            title="Toggle Light/Dark Theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <button 
            className="topbar-btn"
            onClick={handleLogout}
            style={{ borderColor: "#e74c3c" }}
            title="Logout"
          >
            ⇒ LOGOUT
          </button>
        </div>
      </div>

      <nav className="topbar-nav">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) => `topbar-nav-item ${isActive ? "active" : ""}`}
          >
            <span className="topbar-nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Render settings modal */}
      <ShopSettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </header>
  );
}
