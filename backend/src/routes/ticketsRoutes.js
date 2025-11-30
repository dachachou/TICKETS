import express from "express";
import Ticket from "../models/Ticket.js";
import { verificarToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// 📌 Crear un nuevo ticket (usuario autenticado)
router.post("/", verificarToken, async (req, res) => {
  try {
    const { titulo, descripcion } = req.body;

    const nuevoTicket = await Ticket.create({
      titulo,
      descripcion,
      usuarioId: req.user.id, // viene del JWT
      fecha: new Date(),
    });

    res.status(201).json(nuevoTicket);
  } catch (err) {
    console.error("Error creando ticket:", err.message);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// 📌 Listar tickets del usuario autenticado
router.get("/", verificarToken, async (req, res) => {
  try {
    const tickets = await Ticket.findAll({
      where: { usuarioId: req.user.id },
    });
    res.json(tickets);
  } catch (err) {
    console.error("Error listando tickets:", err.message);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

// 📌 Listar tickets asignados al técnico autenticado
router.get("/asignados", verificarToken, async (req, res) => {
  try {
    if (req.user.rol !== "tecnico") {
      return res.status(403).json({ error: "Acceso restringido: solo técnicos" });
    }

    const tickets = await Ticket.findAll({
      where: { tecnicoId: req.user.id },
    });

    res.json(tickets);
  } catch (err) {
    console.error("Error cargando tickets asignados:", err.message);
    res.status(500).json({ error: "Error al cargar tickets asignados" });
  }
});

// 📌 Vistas EJS (si aún las usas)
router.get("/vista", verificarToken, async (req, res) => {
  try {
    const tickets = await Ticket.findAll({ where: { usuarioId: req.user.id } });
    res.render("tickets", { tickets });
  } catch (err) {
    console.error("Error mostrando tickets:", err.message);
    res.status(500).json({ error: "Error al mostrar tickets" });
  }
});

router.get("/login", (req, res) => res.render("login"));
router.get("/crear", (req, res) => res.render("crearTicket"));
router.get("/tecnico", (req, res) => res.render("tecnico"));

export default router;