import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { usuario, logout } = useContext(AuthContext);

  return (
    <nav>
      {usuario ? (
        <>
          <span>Hola {usuario?.nombre}</span>
          <button onClick={logout}>Salir</button>
        </>
      ) : (
        <>
          <Link to="/">Login</Link>
          <Link to="/register">Registro</Link>
        </>
      )}
    </nav>
  );
}