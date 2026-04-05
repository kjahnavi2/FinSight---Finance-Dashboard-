import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role) => {
    login(role);
    navigate("/dashboard");
  };

  return (
    <div style={container}>
      <div style={card}>
        <h1>FinSight Pro</h1>
        <p>Select your role</p>

        <button style={btn} onClick={() => handleLogin("admin")}>
          🚀 Admin Access
        </button>

        <button style={btn} onClick={() => handleLogin("user")}>
          👤 User Access
        </button>
      </div>
    </div>
  );
};

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #0f172a, #1e293b)"
};

const card = {
  padding: "40px",
  borderRadius: "20px",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(15px)",
  textAlign: "center"
};

const btn = {
  display: "block",
  width: "200px",
  margin: "15px auto",
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  background: "#6366f1",
  color: "white",
  cursor: "pointer"
};

export default Login;