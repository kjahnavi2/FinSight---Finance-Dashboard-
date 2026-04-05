import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { role, setRole } = useAuth();

  // 🔥 CLOSE ON OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".sidebar") &&
        !e.target.closest(".menu-btn")
      ) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [open]);

  // 🔥 NAVIGATION HANDLER
  const goTo = (path) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <>
      {/* 🔝 TOP BAR */}
      <div style={topbar}>
        <button
          onClick={() => setOpen(!open)}
          style={menuBtn}
          className="menu-btn"
        >
          ☰
        </button>

        <h3>FinTech</h3>

        {/* 🔥 ROLE SELECTOR */}
        {location.pathname !== "/transactions" && (
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={roleSelect}
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
        )}
      </div>

      {/* 🌫️ OVERLAY */}
      {open && <div style={overlay}></div>}

      {/* 📌 SIDEBAR */}
      <div
        className="sidebar"
        style={{
          ...sidebar,
          left: open ? "0" : "-220px",
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>💳 FinTech</h2>

        <div style={menu}>
          {/* ✅ FIXED LINE HERE */}
          <p style={item} onClick={() => goTo("/dashboard")}>
            🏠 Dashboard
          </p>

          <p style={item} onClick={() => goTo("/analytics")}>
            📊 Analytics
          </p>

          <p style={item} onClick={() => goTo("/insights")}>
            🧠 Insights
          </p>

          <p style={item} onClick={() => goTo("/transactions")}>
            💰 Transactions
          </p>

          <p style={item} onClick={() => goTo("/settings")}>
            ⚙️ Currency
          </p>
        </div>
      </div>
    </>
  );
};

/* 🔝 TOP BAR */
const topbar = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 20px",
  background: "#0f172a",
  color: "#fff",
  position: "fixed",
  width: "100%",
  zIndex: 1000,
};

/* ☰ BUTTON */
const menuBtn = {
  fontSize: "18px",
  background: "none",
  border: "none",
  color: "#fff",
  cursor: "pointer",
};

/* 📌 SIDEBAR */
const sidebar = {
  width: "220px",
  height: "100vh",
  background: "#020617",
  color: "#fff",
  padding: "20px",
  position: "fixed",
  top: 0,
  transition: "0.3s",
  zIndex: 1001,
};

/* 🌫️ OVERLAY */
const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.3)",
  zIndex: 998,
};

/* 📂 MENU */
const menu = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

/* 📌 ITEM */
const item = {
  cursor: "pointer",
  padding: "10px",
  borderRadius: "8px",
};

/* 🔥 ROLE SELECT */
const roleSelect = {
  marginLeft: "auto",
  padding: "5px",
  borderRadius: "6px",
};

export default Sidebar;