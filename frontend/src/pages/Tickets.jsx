import { useEffect, useState } from "react";
import { api } from "../api/api.js";
import { useNavigate } from "react-router-dom";

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function cargar() {
    try {
      const res = await api.get("/tickets");
      setTickets(res.data);
    } catch (err) {
      console.error("Error cargando tickets:", err);

      // Manejo específico de token inválido o expirado
      if (
        err.response &&
        err.response.data &&
        err.response.data.error &&
        err.response.data.error.includes("Token")
      ) {
        localStorage.removeItem("token");
        localStorage.removeItem("rol");
        navigate("/"); // redirige al login
      } else {
        setError("No se pudieron cargar los tickets");
      }
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  return (
    <div>
      <h1>Mis tickets</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {tickets.map((t) => (
        <div key={t.id}>
          <b>{t.titulo}</b>
          <p>{t.descripcion}</p>
          <small>{t.fecha}</small>
          <hr />
        </div>
      ))}
    </div>
  );
}