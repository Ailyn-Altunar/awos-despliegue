import type { ClimaServicePort } from "../../domain/repository/AirQualityServicePort";
import type { AireRepository } from "../../domain/repository/AireRepository";
import type { AireRegistro } from "../../domain/models/AireRegistro";
import { AppError } from "../../../shared/domain/errors/AppError";

export class ConsultarCalidadAire {
  constructor(
    private readonly climaService: ClimaServicePort, 
    private readonly aireRepo: AireRepository         
  ) {}

  async ejecutar(cityId: number, userId: number): Promise<AireRegistro> {
    const ciudad = await this.aireRepo.buscarCiudadPorId(cityId);
    if (!ciudad) {
      throw new AppError("Ciudad no encontrada", 404);
    }

    const datos = await this.climaService.obtenerClima(ciudad.latitude, ciudad.longitude);

    if (!datos) {
      throw new AppError("El servicio del clima no está disponible en este momento", 503);
    }

    const descripcion = this.traducirWeathercode(datos.weathercode);

    const { nivelRiesgo, alerta, alertaCorta } = this.calcularAlerta(
      datos.temperatura,
      datos.humedad,
      datos.viento,
      datos.visibilidad
    );

    const nuevoRegistro: AireRegistro = {
      cityId:      ciudad.id,
      ciudad:      ciudad.name,
      userId,
      temperatura: datos.temperatura,
      sensacion:   datos.sensacion,
      humedad:     datos.humedad,
      viento:      datos.viento,
      visibilidad: datos.visibilidad,
      descripcion,
      alertaCorta,
      alerta,
      nivelRiesgo,
    };

    return await this.aireRepo.guardarRegistro(nuevoRegistro);
  }

  private calcularAlerta(
    temperatura: number,
    humedad: number,
    viento: number,
    visibilidad: number
  ): { nivelRiesgo: string; alerta: string; alertaCorta: string } {

    const alertas: string[] = [];

    if (temperatura >= 40) {
      alertas.push("Temperatura extrema.");
    }

    if (humedad < 30 && viento > 40) {
      alertas.push("Humedad muy baja y viento fuerte. Alto riesgo de incendios forestales.");
    } else if (humedad < 30) {
      alertas.push("Humedad muy baja. Riesgo de incendios forestales.");
    }

    if (viento > 60) {
      alertas.push("Viento muy fuerte. Evite actividades al aire libre.");
    }

    if (visibilidad < 1) {
      alertas.push("Visibilidad muy reducida. Conduzca con precaución.");
    }

    if (alertas.length === 0) {
      return {
        nivelRiesgo:  "bajo",
        alertaCorta:  "Sin alertas activas",
        alerta:       "Condiciones climáticas normales. Sin alertas activas.",
      };
    }

    const esAlto =
      temperatura >= 40 ||
      (humedad < 30 && viento > 40) ||
      viento > 60;

    const primerMensaje  = alertas[0] ?? "";
    const alertaCorta    = primerMensaje.split(".")[0] ?? primerMensaje;

    return {
      nivelRiesgo: esAlto ? "alto" : "moderado",
      alertaCorta,
      alerta:      alertas.join(" "),
    };
  }


  private traducirWeathercode(code: number): string {
    if (code === 0)              return "Despejado";
    if (code <= 2)               return "Parcialmente nublado";
    if (code === 3)              return "Nublado";
    if (code <= 49)              return "Niebla";
    if (code <= 59)              return "Llovizna";
    if (code <= 69)              return "Lluvia";
    if (code <= 79)              return "Nieve";
    if (code <= 84)              return "Chubascos";
    if (code <= 99)              return "Tormenta eléctrica";
    return "Desconocido";
  }
}