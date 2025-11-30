


import { useState } from "react";
import { api } from "../api/api.js";
import { useNavigate } from "react-router-dom";

export default function CrearTickets() {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function enviar(e) {
    e.preventDefault();
    try {
      const res = await api.post("/tickets", {
        titulo,
        descripcion,
      });
      alert("Ticket creado correctamente!");
      navigate("/tickets"); // redirige a la lista de tickets
    } catch (err) {
      console.error("Error creando ticket:", err);
      if (
        err.response &&
        err.response.data &&
        err.response.data.error &&
        err.response.data.error.includes("Token")
      ) {
        // Manejo de token inválido/expirado
        localStorage.removeItem("token");
        localStorage.removeItem("rol");
        navigate("/login");
      } else {
        setError("No se pudo crear el ticket");
      }
    }
  }

  return (
    <form onSubmit={enviar}>
      <h1>Crear Ticket</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Título"
      />
      <textarea
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        placeholder="Descripción"
      />
      <button type="submit">Guardar</button>
    </form>
  );
}