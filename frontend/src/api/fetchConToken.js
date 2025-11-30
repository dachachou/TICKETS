

// src/api/fetchConToken.js

// Helper para hacer peticiones al backend incluyendo el token JWT
export const fetchConToken = async (url, options = {}) => {
  // Recuperar token del localStorage
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Token no encontrado en localStorage");
  }

  // Construir headers con Authorization
  const headers = {
    ...options.headers,
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // Ejecutar fetch con headers y opciones
  return fetch(url, { ...options, headers });
};