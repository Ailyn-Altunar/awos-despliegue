import type { Request, Response, NextFunction } from "express";
import { RegistrarUsuario } from "../../application/use-cases/RegistrarUsuario";
import { LoginUsuario } from "../../application/use-cases/LoginUsuario";
import { PostgresUsuarioRepository } from "../persistence/PostgresUsuarioRepository";
import { JwtService } from "../../../shared/infrastructure/auth/JwtService";
import { pool } from "../../../shared/infrastructure/database/PostgresConfig";

export class UsuarioController {

  async registrar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, lastName, email, password } = req.body;

      if (!name || !lastName || !email || !password) {
        res.status(400).json({ error: "Los campos name, lastName, email y password son requeridos" });
        return;
      }
      const repo    = new PostgresUsuarioRepository(pool);
      const useCase = new RegistrarUsuario(repo);
      const user    = await useCase.ejecutar(name, lastName, email, password);

      res.status(201).json({
        id:       user.id,
        name:     user.name,
        lastName: user.lastName,
        email:    user.email,
      });
    } catch (error) {
      next(error); 
    }
  }

  
  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ error: "Los campos email y password son requeridos" });
        return;
      }

      const repo       = new PostgresUsuarioRepository(pool);
      const jwtService = new JwtService();
      const useCase    = new LoginUsuario(repo, jwtService);
      const result     = await useCase.ejecutar(email, password);

      res.status(200).json({ token: result.token });
    } catch (error) {
      next(error); 
    }
  }
}
