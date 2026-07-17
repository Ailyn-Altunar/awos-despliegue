export interface AireRegistro {
  id?:          number;     
  cityId:       number;     
  ciudad?:      string;     
  userId?:      number;     
  temperatura:  number;     
  sensacion:    number;     
  humedad:      number;     
  viento:       number;     
  visibilidad:  number;     
  descripcion:  string;     
  alertaCorta:  string;     
  alerta:       string;     
  nivelRiesgo:  string;     
  fecha?:       Date;
}
