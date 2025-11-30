

import { db } from "../config/db.js";



export const crearTicket = (req, res) => {
    const {
        titulo,
        descripcion,
        problema_comun,
        causa,
        prioridad
    } = req.body;

    const usuario_creador_id = req.user.id;

    const query = `
        INSERT INTO tickets (titulo, descripcion, problema_comun, causa, prioridad, usuario_creador_id)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(query, [titulo, descripcion, problema_comun, causa, prioridad, usuario_creador_id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Ticket creado exitosamente", id: result.insertId });
    });
};
