CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  last_name     VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  password_hash TEXT         NOT NULL,
  created_at    TIMESTAMP    DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cities (
  id        SERIAL PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,
  latitude  DECIMAL(9,6) NOT NULL,
  longitude DECIMAL(9,6) NOT NULL
);

INSERT INTO cities (name, latitude, longitude) VALUES
  ('Tuxtla Gutiérrez', 16.7530,  -93.1167),
  ('Tapachula',        14.8989,  -92.2635),
  ('San Cristóbal',    16.7370,  -92.6376),
  ('Comitán',          16.2522,  -92.1353),
  ('Palenque',         17.5169,  -91.9828),
  ('Tonalá',           16.0833,  -93.7500),
  ('Ocosingo',         16.9000,  -92.1000),
  ('Pichucalco',       17.5167,  -93.1167)
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS weather_logs (
  id            SERIAL PRIMARY KEY,
  user_id       INT           NOT NULL REFERENCES users(id),
  city_id       INT           NOT NULL REFERENCES cities(id),
  temperatura   DECIMAL(5,2)  NOT NULL,
  sensacion     DECIMAL(5,2)  NOT NULL,
  humedad       INT           NOT NULL,
  viento        DECIMAL(6,2)  NOT NULL,
  visibilidad   DECIMAL(6,2)  NOT NULL,
  descripcion   VARCHAR(100)  NOT NULL,
  alerta_corta  VARCHAR(80)   NOT NULL,  
  alerta        TEXT          NOT NULL,  
  nivel_riesgo  VARCHAR(20)   NOT NULL,
  fecha         TIMESTAMPTZ   DEFAULT NOW()
);
