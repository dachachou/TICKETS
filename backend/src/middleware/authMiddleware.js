



import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const header = req.headers["authorization"];

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No se envió token" });
  }

  const token = header.split(" ")[1];

  try {
    // Verificar el token con la clave del .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // usuario decodificado
    next();
  } catch (err) {
    console.error("Error verificando token:", err.message);
    return res.status(401).json({ error: "Token inválido o expirado" });
  }
};