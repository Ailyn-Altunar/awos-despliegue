import type { ClimaServicePort, ClimaData } from "../../domain/repository/AirQualityServicePort";

export class OpenMeteoAdapter implements ClimaServicePort {

  async obtenerClima(lat: number, lon: number): Promise<ClimaData | null> {
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${lat}` +
      `&longitude=${lon}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,visibility,weathercode` +
      `&wind_speed_unit=kmh`;

    try {
      const respuesta = await fetch(url);

      if (!respuesta.ok) {
        throw new Error(`Open-Meteo respondió con error ${respuesta.status}`);
      }

      const json = await respuesta.json() as {
        current: {
          temperature_2m:        number;
          apparent_temperature:  number;
          relative_humidity_2m:  number;
          wind_speed_10m:        number;
          visibility:            number;
          weathercode:           number;
        };
      };

      const c = json.current;

      return {
        temperatura:  c.temperature_2m,
        sensacion:    c.apparent_temperature,
        humedad:      c.relative_humidity_2m,
        viento:       c.wind_speed_10m,
        visibilidad:  c.visibility / 1000, 
        weathercode:  c.weathercode,
      };

    } catch (error) {
      console.error("Error al contactar Open-Meteo (tolerancia a fallos activa):", error);
      return null;
    }
  }
}