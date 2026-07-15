import bcrypt from "bcryptjs";
import type { UsuarioRepository } from "../../domain/repository/UsuarioRepository";
import type { TokenServicePort } from "../../../shared/domain/ports/TokenServicePort";

export class LoginUsuario {
  constructor(
    private readonly usuarioRepo: UsuarioRepository,
    private readonly tokenService: TokenServicePort
  ) {}

  async ejecutar(email: string, password: string) {
    const user = await this.usuarioRepo.findByEmail(email);
    if (!user) {
      throw new Error("Credenciales inválidas");
    }

    const isCorrect = await bcrypt.compare(password, user.passwordHash);
    if (!isCorrect) {
      throw new Error("Credenciales inválidas"); 
    }

    const token = this.tokenService.firmar({
      sub: user.id,
      email: user.email,
    });

    return { token };
  }
}
