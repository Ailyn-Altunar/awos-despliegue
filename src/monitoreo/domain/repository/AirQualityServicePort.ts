export interface ClimaData {
  temperatura:  number;  
  sensacion:    number;  
  humedad:      number;  
  viento:       number;  
  visibilidad:  number;  
  weathercode:  number; 
}

export interface ClimaServicePort {
  obtenerClima(lat: number, lon: number): Promise<ClimaData | null>;
}
