# Clima Seguro Agro — Backend

API REST para consulta de clima y alertas agrícolas en municipios de Chiapas.  
Construida con arquitectura hexagonal (Ports & Adapters), Express, PostgreSQL y JWT.

---

## Stack

- **Runtime:** Node.js + TypeScript
- **Framework:** Express
- **Base de datos:** PostgreSQL
- **Autenticación:** JWT (jsonwebtoken)
- **API externa:** [Open-Meteo](https://open-meteo.com/) — gratuita, sin API key

---

## Instalación

```bash
npm install
```

Crea un archivo `.env` con las siguientes variables:

```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=monitoreo_aire
JWT_SECRET=cualquier_texto_secreto
JWT_EXPIRES_IN=1h
```

Ejecuta el schema en PostgreSQL:

```sql
-- archivo: src/shared/infrastructure/database/schema.sql
```

Arranca el servidor:

```bash
npm run dev
```

---

## Endpoints

### Autenticación

#### `POST /auth/register` — Registrar usuario
**Body:**
```json
{ "name": "Juan", "lastName": "López", "email": "juan@mail.com", "password": "123456" }
```
| Código | Descripción |
|--------|-------------|
| 201 | Usuario creado correctamente |
| 400 | Faltan campos en el body |
| 409 | El email ya está registrado |
| 500 | Error interno del servidor |

---

#### `POST /auth/login` — Iniciar sesión
**Body:**
```json
{ "email": "juan@mail.com", "password": "123456" }
```
| Código | Descripción |
|--------|-------------|
| 200 | Login exitoso — devuelve `{ token }` |
| 400 | Faltan campos en el body |
| 401 | Credenciales inválidas |
| 500 | Error interno del servidor |

---

### Monitoreo del clima

> Todas las rutas de monitoreo (excepto `/cities`) requieren el header:  
> `Authorization: Bearer <token>`

#### `GET /cities` — Lista de ciudades disponibles
| Código | Descripción |
|--------|-------------|
| 200 | Lista de ciudades de Chiapas |
| 500 | Error interno del servidor |

---

#### `GET /air-quality?cityId=1` — Consultar clima de una ciudad
| Código | Descripción |
|--------|-------------|
| 200 | Datos del clima + alerta generada por el backend |
| 400 | Falta el parámetro `cityId` |
| 401 | Token ausente o inválido |
| 404 | Ciudad no encontrada |
| 503 | Open-Meteo no está disponible |
| 500 | Error interno del servidor |

**Respuesta exitosa:**
```json
{
  "id": 1,
  "ciudad": "Tuxtla Gutiérrez",
  "temperatura": 34,
  "sensacion": 38,
  "humedad": 28,
  "viento": 42,
  "visibilidad": 9.2,
  "descripcion": "Parcialmente nublado",
  "alertaCorta": "Humedad muy baja y viento fuerte",
  "alerta": "Humedad muy baja y viento fuerte. Alto riesgo de incendios forestales.",
  "nivelRiesgo": "alto",
  "fecha": "2026-07-16T20:32:00.000Z"
}
```

---

#### `GET /air-quality/history` — Historial del usuario logueado
| Código | Descripción |
|--------|-------------|
| 200 | Últimas 10 consultas del usuario autenticado |
| 401 | Token ausente o inválido |
| 500 | Error interno del servidor |

---

## Arquitectura

```
src/
├── shared/                        → utilidades compartidas entre módulos
│   ├── domain/
│   │   ├── errors/AppError.ts     → error con código HTTP personalizado
│   │   └── ports/TokenServicePort.ts
│   └── infrastructure/
│       ├── auth/JwtService.ts     → firma y verifica JWT
│       ├── database/PostgresConfig.ts
│       └── http/middlewares/
│           ├── authMiddleware.ts  → verifica el JWT en rutas protegidas
│           └── errorHandler.ts   → maneja todos los errores globalmente
│
├── usuarios/                      → módulo de autenticación
│   ├── domain/
│   ├── application/use-cases/     → RegistrarUsuario, LoginUsuario
│   └── infrastructure/
│
└── monitoreo/                     → módulo de clima
    ├── domain/
    ├── application/use-cases/     → ConsultarCalidadAire (semáforo + alerta)
    └── infrastructure/
        └── external-services/     → OpenMeteoAdapter (API externa)
```

## Códigos de respuesta

| Código | Significado |
|--------|-------------|
| 200 | Éxito |
| 201 | Recurso creado |
| 400 | Datos inválidos o incompletos |
| 401 | No autenticado (sin token o credenciales incorrectas) |
| 404 | Recurso no encontrado |
| 409 | Conflicto (ej: email duplicado) |
| 503 | Servicio externo no disponible |
| 500 | Error interno del servidor |
