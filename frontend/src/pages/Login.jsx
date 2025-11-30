import { useState, useContext } from "react";
import { api, setAuthToken } from "../api/api.js"; // 👈 importa setAuthToken
import { AuthContext } from "../context/AuthContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);

  async function enviar(e) {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });

      // 👇 guardar y configurar el token
      setAuthToken(res.data.token);
      localStorage.setItem("rol", res.data.rol);

      login(res.data);
      alert("Login correcto!");
      window.location.href = "/tickets";
    } catch (err) {
      alert("Error de login");
    }
  }

  return (
    <form onSubmit={enviar}>
      <h1>Login</h1>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Correo electrónico"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Contraseña"
      />
      <button>Ingresar</button>
    </form>
  );
}