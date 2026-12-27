import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      await api("/api/auth/csrf/");
      const res = await api("/api/me/");
      if (res.ok) setUser(res.data);
      setLoading(false);
    };
    init();
  }, []);

  const login = async (email, password) => {
    const res = await api("/api/auth/login/", {
      method: "POST",
      body: { email, password },
    });
    if (res.ok) setUser(res.data);
    return res;
  };

  const logout = async () => {
    await api("/api/auth/logout/", { method: "POST" });
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
