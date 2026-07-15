import type { Request, Response, NextFunction } from "express";

//Errores globales
export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error(err.message);
  res.status(500).json({ error: err.message });
}
