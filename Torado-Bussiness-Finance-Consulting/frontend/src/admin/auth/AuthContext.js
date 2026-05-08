import React, { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../api";

const AuthContext = createContext(null);

const STORAGE_KEY = "torado-admin-auth";

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { token: "", user: null };
  });
  const [loading, setLoading] = useState(Boolean(auth.token));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
  }, [auth]);

  useEffect(() => {
    const loadProfile = async () => {
      if (!auth.token) {
        setLoading(false);
        return;
      }

      try {
        const payload = await apiRequest("/api/admin/auth/profile", {
          token: auth.token,
        });
        setAuth((current) => ({
          ...current,
          user: payload.data,
        }));
      } catch (_error) {
        setAuth({ token: "", user: null });
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [auth.token]);

  const login = async (email, password) => {
    const payload = await apiRequest("/api/admin/auth/login", {
      method: "POST",
      body: { email, password },
    });

    setAuth({
      token: payload.token,
      user: payload.user,
    });
  };

  const logout = () => {
    setAuth({ token: "", user: null });
  };

  return (
    <AuthContext.Provider value={{ ...auth, loading, login, logout, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
