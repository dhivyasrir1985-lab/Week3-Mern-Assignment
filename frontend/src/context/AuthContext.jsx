import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo
} from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("week3_token"));
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("week3_user") || "null"); }
    catch { return null; }
  });

  async function authenticate(endpoint, credentials) {
    const { data } = await api.post(`/auth/${endpoint}`, credentials);
    localStorage.setItem("week3_token", data.token);
    localStorage.setItem("week3_user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  const login = (credentials) => authenticate("login", credentials);
  const register = (details) => authenticate("register", details);

  function logout() {
    localStorage.removeItem("week3_token");
    localStorage.removeItem("week3_user");
    setToken(null);
    setUser(null);
  }

  const value = useMemo(() => ({ token, user, login, register, logout, setUser }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
