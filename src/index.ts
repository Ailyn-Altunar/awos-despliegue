import dotenv from "dotenv";
dotenv.config(); 

import express from "express";
import cors from "cors";

import authRouter      from "./usuarios/infrastructure/routes/authRouter";
import monitoreoRouter from "./monitoreo/infrastructure/routes/monitoreoRouter";

import { errorHandler } from "./shared/infrastructure/http/middlewares/errorHandler";

const app  = express();
const PORT = process.env["PORT"] ?? 3000;


app.use(cors({ origin: "*" }));

app.use(express.json());


app.use(authRouter);      
app.use(monitoreoRouter); 

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
