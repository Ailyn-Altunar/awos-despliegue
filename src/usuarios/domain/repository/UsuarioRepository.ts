import type { Usuario } from "../models/Usuario";

export interface UsuarioRepository {
  save(data: {
    name: string;
    lastName: string;
    email: string;
    passwordHash: string;
  }): Promise<Usuario>;

  findByEmail(email: string): Promise<Usuario | null>;
  findById(id: number): Promise<Usuario | null>;
}