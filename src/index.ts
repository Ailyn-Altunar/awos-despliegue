import dotenv from "dotenv";
dotenv.config(); // siempre primero

import express from "express";
import usuarioRoutes from "./usuarios/infrastructure/routes/authRouter";
import { errorHandler } from "./shared/infrastructure/http/middlewares/errorHandler";

const app = express();
const PORT = process.env["PORT"] ?? 3000;

// Middlewares globales
app.use(express.json()); 

// Rutas
app.use(usuarioRoutes);

// Middleware de errores (siempre al final)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
