import dotenv from "dotenv";
dotenv.config(); 

import express from "express";
import cors from "cors";

import authRouter      from "./usuarios/infrastructure/routes/authRouter";
import monitoreoRouter from "./monitoreo/infrastructure/routes/monitoreoRouter";

import { errorHandler } from "./shared/infrastructure/http/middlewares/errorHandler";

const app  = express();
const PORT = process.env["PORT"] ?? 3001;

app.use(cors({
  origin: process.env["FRONTEND_URL"] ?? "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());


app.use(authRouter);      
app.use(monitoreoRouter); 

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});