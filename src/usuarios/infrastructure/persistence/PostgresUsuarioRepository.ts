import type { Pool } from "pg";
import type { UsuarioRepository } from "../../domain/repository/UsuarioRepository";
import { Usuario } from "../../domain/models/Usuario";

export class PostgresUsuarioRepository implements UsuarioRepository {

  constructor(private readonly pool: Pool) {}

  async save(data: {
    name: string;
    lastName: string;
    email: string;
    passwordHash: string;
  }): Promise<Usuario> {
    const result = await this.pool.query(
      `INSERT INTO users (name, last_name, email, password_hash)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, last_name, email, password_hash`,
      [data.name, data.lastName, data.email, data.passwordHash]
    );

    return this.mapToModel(result.rows[0]);
  }

  async findByEmail(email: string): Promise<Usuario | null> {
    const result = await this.pool.query(
      `SELECT id, name, last_name, email, password_hash
       FROM users
       WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0) return null;
    return this.mapToModel(result.rows[0]);
  }

  async findById(id: number): Promise<Usuario | null> {
    const result = await this.pool.query(
      `SELECT id, name, last_name, email, password_hash
       FROM users
       WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) return null;
    return this.mapToModel(result.rows[0]);
  }

  private mapToModel(row: Record<string, unknown>): Usuario {
    return new Usuario(
      row["id"] as number,
      row["name"] as string,
      row["last_name"] as string,
      row["email"] as string,
      row["password_hash"] as string
    );
  }
}
