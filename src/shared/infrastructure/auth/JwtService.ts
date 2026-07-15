import jwt from "jsonwebtoken";
import type { TokenServicePort } from "../../domain/ports/TokenServicePort";

export class JwtService implements TokenServicePort {
  private readonly secret: string;
  private readonly expiresIn: string;

  constructor() {
    this.secret = process.env["JWT_SECRET"] ?? "fallback_secret";
    this.expiresIn = process.env["JWT_EXPIRES_IN"] ?? "1h";
  }

  firmar(payload: Record<string, unknown>): string {
    return jwt.sign(payload, this.secret, {
      expiresIn: this.expiresIn as jwt.SignOptions["expiresIn"],
    });
  }

  verificar(token: string): Record<string, unknown> | null {
    try {
      return jwt.verify(token, this.secret) as Record<string, unknown>;
    } catch {
      return null;
    }
  }
}
