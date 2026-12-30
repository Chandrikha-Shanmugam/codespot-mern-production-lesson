import { createContext, useContext, useState } from "react";
import api, { setToken } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // only the public profile lives in React state, not the password or token
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    setToken(data.token);
    const me = await api.get("/users/me");
    setUser(me.data.user);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
