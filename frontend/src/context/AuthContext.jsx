

import { createContext, useState } from "react";
import { setAuthToken } from "../api/api.js";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  function login(data) {
    setUsuario(data.usuario);
    setAuthToken(data.token);
  }

  function logout() {
    setUsuario(null);
    setAuthToken(null);
    window.location.href = "/"; // redirige al login
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
