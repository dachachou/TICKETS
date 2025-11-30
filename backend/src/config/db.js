// src/config/db.js
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// 🔧 Configuración de conexión a MySQL
const db = new Sequelize(
  process.env.DB_NAME || "tickets",
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: false, // evita mostrar queries en consola
  }
);

// 📌 Función para conectar y sincronizar modelos
export const connectDB = async () => {
  try {
    await db.authenticate();
    console.log("🟢 Conexión MySQL establecida correctamente!");

    // ✅ Usa alter en lugar de force
    // alter: ajusta tablas a los modelos sin borrar datos ni índices
    await db.sync({ alter: true });
    console.log("🟢 Modelos sincronizados correctamente!");
  } catch (error) {
    console.error("❌ Error conexión DB:", error);
  }
};

export default db;