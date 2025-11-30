// src/models/User.js
import { DataTypes } from "sequelize";
import db from "../config/db.js";

const User = db.define("User", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  rol: {
    type: DataTypes.ENUM("usuario", "supervisor", "tecnico"),
    defaultValue: "usuario",
  },
}, {
  tableName: "users",
  timestamps: false,
});

export default User;