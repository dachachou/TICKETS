//import express from "express";
//import cors from "cors";
//import dotenv from "dotenv";
//import db, { connectDB } from "./config/db.js";
//import authRouter from "./routes/authRoutes.js";

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/authRoutes.js";
import ticketsRouter from "./routes/ticketsRoutes.js";
import { connectDB } from "./config/db.js";
import path from "path";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Configurar EJS (si aún lo usas)
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src/views"));

// Rutas correctas
app.use("/api/auth", authRouter);       // 👈 usa el import correcto
app.use("/api/tickets", ticketsRouter); // 👈 ahora bajo /api

// Rutas API (para React)
app.use("/api/tickets", ticketsRouter);

// Rutas vistas EJS (para navegador)
app.use("/tickets", ticketsRouter);


// Conectar DB y arrancar servidor
const PORT = process.env.PORT || 4000;
connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

