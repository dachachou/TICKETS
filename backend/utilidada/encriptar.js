

// utils/encriptar.js
import bcrypt from "bcrypt";

const encriptar = async () => {
  const passwordPlano = "$2b$10$ifIXpWrq/u06aOQJFJjZxu6o9AslJB1/y6kF3zh81e5PSvsKibm56"; // 👈 cambia esto por la contraseña que quieras
  const saltRounds = 10;

  const hash = await bcrypt.hash(passwordPlano, saltRounds);
  console.log("Contraseña encriptada:", hash);
};

encriptar();