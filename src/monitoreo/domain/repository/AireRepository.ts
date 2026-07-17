import type { AireRegistro } from "../models/AireRegistro";
import type { City } from "../models/City";

export interface AireRepository {
  guardarRegistro(registro: AireRegistro): Promise<AireRegistro>;
  obtenerHistorial(userId: number): Promise<AireRegistro[]>;
  obtenerCiudades(): Promise<City[]>;
  buscarCiudadPorId(id: number): Promise<City | null>;
}
