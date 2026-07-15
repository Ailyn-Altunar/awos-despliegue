import type { Request, Response, NextFunction } from "express";
import { JwtService } from "../../auth/JwtService";

const jwtService = new JwtService();

declare global {
  namespace Express {
    interface Request {
      usuarioActual?: Record<string, unknown>;
    }
  }
}

// valida que el JWT sea válido
export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Token requerido" });
    return;
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    res.status(401).json({ error: "Token requerido" });
    return;
  }

  const payload = jwtService.verificar(token);

  if (!payload) {
    res.status(401).json({ error: "Token inválido o expirado" });
    return;
  }

  req.usuarioActual = payload;
  next();
}
