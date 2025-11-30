// src/routes/auth.routes.js
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";   // 👈 usamos el modelo Sequelize

const router = express.Router();

// 🔑 Login de usuario
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Buscar usuario por email usando Sequelize
    const usuario = await User.findOne({ where: { email } });
    if (!usuario) {
      return res.status(401).json({ error: "Usuario no encontrado" });
    }

    // Comparar contraseña con bcrypt
    const esValida = await bcrypt.compare(password, usuario.password);
    if (!esValida) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    // Generar token JWT
    const token = jwt.sign(
      {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
      process.env.JWT_SECRET || "CLAVE_SECRETA",
      { expiresIn: "1h" }
    );

    // Enviar respuesta al frontend
    res.json({
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
      token,
    });
  } catch (err) {
    console.error("Error en login:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

export default router;