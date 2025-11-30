import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// Vista login
router.get("/login", (req, res) => {
  res.render("login");
});

// Vista para crear tickets
router.get("/crear-ticket", (req, res) => {
  res.render("crearTicket");
});

// Vista para técnicos
router.get("/tecnico", (req, res) => {
  res.render("tecnico");
});

// Vista para crear usuarios
router.get("/crear-usuario", (req, res) => {
  res.render("crearUsuario");
});

// 📌 Login de usuario
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = await User.findOne({ where: { email } });
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const passwordValida = await bcrypt.compare(password, usuario.password);
    if (!passwordValida) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    const payload = {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    };

    // ✅ Firmar el token con expiración razonable
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "3h", // puedes aumentar a "7d" si quieres más tiempo
    });

    // ✅ Respuesta clara con token y rol
    res.json({
      token,
      rol: usuario.rol,
      usuario: payload,
      expira: "3h", // información útil para el frontend
    });
  } catch (err) {
    console.error("Error en login:", err.message);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

export default router;