import bcrypt from "bcryptjs";
import type { UsuarioRepository } from "../../domain/repository/UsuarioRepository";
import { AppError } from "../../../shared/domain/errors/AppError";

export class RegistrarUsuario {
  constructor(private readonly usuarioRepo: UsuarioRepository) {}

  async ejecutar(name: string, lastName: string, email: string, password: string) {
    const exists = await this.usuarioRepo.findByEmail(email);
    if (exists) {
      throw new AppError("El email ya está registrado", 409);
    }

    const passwordHash = await bcrypt.hash(password, 10);
    return await this.usuarioRepo.save({ name, lastName, email, passwordHash });
  }
}
