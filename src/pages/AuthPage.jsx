import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AuthPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = () => {
    if (!username || !password) {
      alert("Enter username & password");
      return;
    }

    login(username, role);

    // 🔥 FIX: go to dashboard (NOT "/")
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>FinSight</h1>
      <p style={styles.subtitle}>Smart Finance Dashboard</p>

      <div style={styles.cardWrapper}>

        {/* 🔵 LOGIN */}
        <div style={{ ...styles.card, ...styles.loginCard }}>
          <h2>Welcome Back 👋</h2>
          <p>Login as Admin or Viewer</p>

          <select style={styles.input} onChange={(e) => setRole(e.target.value)}>
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>

          <input
            style={styles.input}
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={styles.loginBtn} onClick={handleAuth}>
            Login
          </button>
        </div>

        {/* 🟣 SIGNUP */}
        <div style={{ ...styles.card, ...styles.signupCard }}>
          <h2>New Here? 🚀</h2>
          <p>Create account & start tracking</p>

          <select style={styles.input} onChange={(e) => setRole(e.target.value)}>
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>

          <input
            style={styles.input}
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={styles.signupBtn} onClick={handleAuth}>
            Signup
          </button>
        </div>

      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white",
  },

  title: {
    fontSize: "3.5rem",
    fontWeight: "bold",
    marginBottom: "10px",
    letterSpacing: "2px",
  },

  subtitle: {
    marginBottom: "40px",
    color: "#94a3b8",
  },

  cardWrapper: {
    display: "flex",
    gap: "50px",
    flexWrap: "wrap", // 🔥 responsive fix
    justifyContent: "center",
  },

  card: {
    width: "300px",
    padding: "30px",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  },

  loginCard: {
    background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
  },

  signupCard: {
    background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },

  loginBtn: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#0f172a",
    color: "white",
    cursor: "pointer",
  },

  signupBtn: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#1e1b4b",
    color: "white",
    cursor: "pointer",
  },
};

export default AuthPage;