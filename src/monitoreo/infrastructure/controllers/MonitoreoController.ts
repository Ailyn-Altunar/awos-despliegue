import type { Request, Response, NextFunction } from "express";
import { ConsultarCalidadAire } from "../../application/use-cases/ConsultarCalidadAireUseCase";
import { OpenMeteoAdapter } from "../external-services/OpenMeteoAdapter";
import { PostgresAireRepository } from "../repositories/PostgresAireRepository";
import { pool } from "../../../shared/infrastructure/database/PostgresConfig";

export class MonitoreoController {

  async consultar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const cityId = parseInt(req.query["cityId"] as string);
      if (isNaN(cityId)) {
        res.status(400).json({ error: "Se requiere el parámetro cityId" });
        return;
      }
      const userId = req.usuarioActual?.["sub"] as number;
      const adapter  = new OpenMeteoAdapter();
      const repo     = new PostgresAireRepository(pool);
      const useCase  = new ConsultarCalidadAire(adapter, repo);
      const resultado = await useCase.ejecutar(cityId, userId);
      res.status(200).json(resultado);

    } catch (error) {
      next(error);
    }
  }

  async historial(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.usuarioActual?.["sub"] as number;
      const repo      = new PostgresAireRepository(pool);
      const registros = await repo.obtenerHistorial(userId);

      res.status(200).json(registros);
    } catch (error) {
      next(error);
    }
  }

  async ciudades(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const repo     = new PostgresAireRepository(pool);
      const ciudades = await repo.obtenerCiudades();

      res.status(200).json(ciudades);
    } catch (error) {
      next(error);
    }
  }
}
