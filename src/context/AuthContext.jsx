import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("viewer");

  // 🔄 Load saved data
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedRole = localStorage.getItem("role");

    if (savedUser) setUser(savedUser);
    if (savedRole) setRole(savedRole);
  }, []);

  // 💾 Sync role
  useEffect(() => {
    if (role) {
      localStorage.setItem("role", role);
    }
  }, [role]);

  // 🔐 LOGIN
  const login = (username, selectedRole) => {
    setUser(username);
    setRole(selectedRole);

    localStorage.setItem("user", username);
    localStorage.setItem("role", selectedRole);
  };

  // 🚪 LOGOUT
  const logout = () => {
    setUser(null);
    setRole("viewer");

    localStorage.removeItem("user");
    localStorage.removeItem("role");
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);