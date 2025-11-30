// src/models/Ticket.js
import { DataTypes } from "sequelize";
import db from "../config/db.js";
import User from "./User.js";

const Ticket = db.define("Ticket", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  estado: {
    type: DataTypes.ENUM("pendiente", "en_progreso", "resuelto"),
    defaultValue: "pendiente",
  },
  fecha: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  tecnicoId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
}, {
  timestamps: true,
});

// Relaciones
User.hasMany(Ticket, { foreignKey: "usuarioId" });
Ticket.belongsTo(User, { foreignKey: "usuarioId" });

User.hasMany(Ticket, { foreignKey: "tecnicoId", as: "ticketsAsignados" });
Ticket.belongsTo(User, { foreignKey: "tecnicoId", as: "tecnico" });

export default Ticket;