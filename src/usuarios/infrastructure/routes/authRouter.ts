import { Router } from "express";
import { UsuarioController } from "../controllers/UsuarioController";
import { authMiddleware } from "../../../shared/infrastructure/http/middlewares/authMiddleware";

const router = Router();
const controller = new UsuarioController();

//rutas publicas
router.post("/auth/register", (req, res, next) => controller.registrar(req, res, next));
router.post("/auth/login",    (req, res, next) => controller.login(req, res, next));

//ejm. de ruta protegida router.get("/users/profile", authMiddleware, (req, res) => controller.perfil(req, res));

export default router;
