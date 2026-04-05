import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Header = () => {
  const { logout, role } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(true);

  const toggleTheme = () => {
    setDark(!dark);

    document.body.style.background = dark
      ? "#f1f5f9"
      : "linear-gradient(135deg, #0f172a, #1e293b)";

    document.body.style.color = dark ? "#000" : "#fff";
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={header}>
      <h3 style={{ fontWeight: "600" }}>
        {role ? role.toUpperCase() + " DASHBOARD" : "DASHBOARD"}
      </h3>

      <div style={{ display: "flex", gap: "10px" }}>
        <button style={btn} onClick={toggleTheme}>🌙</button>
        <button style={btn} onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 25px",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(12px)",
  borderBottom: "1px solid rgba(255,255,255,0.1)",
};

const btn = {
  padding: "8px 14px",
  borderRadius: "8px",
  border: "none",
  background: "#6366f1",
  color: "white",
  cursor: "pointer",
};

export default Header;