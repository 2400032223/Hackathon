import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Load from localStorage on initial load (persistent login)
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("user")) || null
  );

  // Login Function
  const login = (email, password) => {
    const saved = JSON.parse(localStorage.getItem("registeredUser"));
    if (saved && saved.email === email && saved.password === password) {
      setUser(saved);
      localStorage.setItem("user", JSON.stringify(saved));
      return true;
    }
    return false;
  };

  // Logout Function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
