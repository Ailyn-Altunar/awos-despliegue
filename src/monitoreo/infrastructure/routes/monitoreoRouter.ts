import { Router } from "express";
import { MonitoreoController } from "../controllers/MonitoreoController";
import { authMiddleware } from "../../../shared/infrastructure/http/middlewares/authMiddleware";

const router = Router();
const controller = new MonitoreoController();

router.get(
  "/cities",
  (req, res, next) => controller.ciudades(req, res, next)
);

router.get(
  "/air-quality",
  authMiddleware,
  (req, res, next) => controller.consultar(req, res, next)
);

router.get(
  "/air-quality/history",
  authMiddleware,
  (req, res, next) => controller.historial(req, res, next)
);

export default router;
