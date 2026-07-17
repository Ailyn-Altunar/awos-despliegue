import type { Pool } from "pg";
import type { AireRepository } from "../../domain/repository/AireRepository";
import type { AireRegistro } from "../../domain/models/AireRegistro";
import type { City } from "../../domain/models/City";

export class PostgresAireRepository implements AireRepository {

  constructor(private readonly pool: Pool) {}

  async guardarRegistro(registro: AireRegistro): Promise<AireRegistro> {
    const result = await this.pool.query(
      `INSERT INTO weather_logs
         (user_id, city_id, temperatura, sensacion, humedad, viento, visibilidad, descripcion, alerta_corta, alerta, nivel_riesgo)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [
        registro.userId,
        registro.cityId,
        registro.temperatura,
        registro.sensacion,
        registro.humedad,
        registro.viento,
        registro.visibilidad,
        registro.descripcion,
        registro.alertaCorta,
        registro.alerta,
        registro.nivelRiesgo,
      ]
    );

    return {
      ...this.mapToModel(result.rows[0]),
      ciudad: registro.ciudad,
    };
  }

  async obtenerHistorial(userId: number): Promise<AireRegistro[]> {
    const result = await this.pool.query(
      `SELECT
         w.id, w.user_id, w.city_id, c.name AS ciudad,
         w.temperatura, w.sensacion, w.humedad, w.viento,
         w.visibilidad, w.descripcion, w.alerta, w.nivel_riesgo, w.fecha
       FROM weather_logs w
       JOIN cities c ON c.id = w.city_id
       WHERE w.user_id = $1
       ORDER BY w.fecha DESC
       LIMIT 10`,
      [userId]
    );

    return result.rows.map((row) => this.mapToModelWithCity(row));
  }

  async obtenerCiudades(): Promise<City[]> {
    const result = await this.pool.query(
      `SELECT id, name, latitude, longitude FROM cities ORDER BY name`
    );

    return result.rows.map((row) => ({
      id:        row["id"]        as number,
      name:      row["name"]      as string,
      latitude:  row["latitude"]  as number,
      longitude: row["longitude"] as number,
    }));
  }

  async buscarCiudadPorId(id: number): Promise<City | null> {
    const result = await this.pool.query(
      `SELECT id, name, latitude, longitude FROM cities WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) return null;

    const row = result.rows[0];
    return {
      id:        row["id"]        as number,
      name:      row["name"]      as string,
      latitude:  row["latitude"]  as number,
      longitude: row["longitude"] as number,
    };
  }

  private mapToModel(row: Record<string, unknown>): AireRegistro {
    return {
      id:          row["id"]           as number,
      cityId:      row["city_id"]      as number,
      userId:      row["user_id"]      as number,
      temperatura: row["temperatura"]  as number,
      sensacion:   row["sensacion"]    as number,
      humedad:     row["humedad"]      as number,
      viento:      row["viento"]       as number,
      visibilidad: row["visibilidad"]  as number,
      descripcion: row["descripcion"]   as string,
      alertaCorta: row["alerta_corta"]  as string,
      alerta:      row["alerta"]        as string,
      nivelRiesgo: row["nivel_riesgo"] as string,
      fecha:       new Date(row["fecha"] as string),
    };
  }

  private mapToModelWithCity(row: Record<string, unknown>): AireRegistro {
    return {
      ...this.mapToModel(row),
      ciudad: row["ciudad"] as string,
    };
  }
}
