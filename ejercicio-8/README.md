# Ejercicio 8: Docker Compose

## Objetivo

Orquestar múltiples servicios con un solo comando.

## El Problema

Hasta ahora, cada servicio requiere comandos separados:

- `docker network create ...`
- `docker volume create ...`
- `docker run ...` para cada contenedor
- Manejar variables de entorno manualmente

**Docker Compose** lo simplifica a un solo archivo.

Es ideal para ambientes de desarrollo locales, sobre todo si tenemos muchos equipos trabajando en muchas aplicaciones
distintas, y nuestro equipo precisa de otras aplicaciones para correr pero nosotros no las mantenemos.

## Archivos del ejercicio

```
ejercicio-8/
├── docker-compose.yml    # Orquestación completa
└── api/
    ├── package.json
    ├── index.js          # API con conexión a DB
    └── Dockerfile
```

## docker-compose.yml explicado

```yaml
version: '3.8'

services:
  api: # Servicio 1: API Node.js
    build: ./api
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgres://user:password@db:5432/myapp
    depends_on:
      db:
        condition: service_healthy
    networks:
      - app-network

  db: # Servicio 2: PostgreSQL
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=myapp
    volumes:
      - postgres-data:/var/lib/postgresql/data
    networks:
      - app-network

  redis: # Servicio 3: Redis
    image: redis:7-alpine
    networks:
      - app-network

networks:
  app-network:            # Red compartida

volumes:
  postgres-data:          # Volumen persistente
```

## Comandos principales

### Iniciar todo

```bash
cd ejercicio-8

#(para generar el package-lock.json, node_modules se puede borrar)
cd api && npm i && cd ..

# Construir e iniciar en background (sin el -d, si matamos esa consola, muere el stack)
docker-compose up -d

# Ver logs
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f api
```

### Verificar servicios

```bash
# Ver contenedores corriendo
docker-compose ps

# Probar la API
curl http://localhost:3123

# Verificar health
curl http://localhost:3123/health
```

### Detener y limpiar

```bash
# Detener servicios
docker-compose down

# Detener y eliminar volúmenes
docker-compose down -v

# Detener y eliminar imágenes
docker-compose down --rmi all
```

## Comandos útiles

```bash
# Reconstruir imágenes
docker-compose build

# Reiniciar un servicio
docker-compose restart api

# Ver variables de entorno
docker-compose config

# Ejecutar comando en contenedor
docker-compose exec api sh

# Ver uso de recursos
docker-compose top
```

## depends_on con condiciones

```yaml
depends_on:
  db:
    condition: service_healthy  # Espera a que DB esté healthy
  redis:
    condition: service_started  # Solo espera a que inicie
```

## Healthchecks en Compose

```yaml
healthcheck:
  test: [ "CMD", "wget", "--spider", "http://localhost:3000/health" ]
  interval: 30s
  timeout: 3s
  retries: 3
  start_period: 10s
```

## Variables de entorno

### Desde archivo .env

```bash
# Crear .env
echo "DATABASE_URL=postgres://user:pass@db:5432/myapp" > .env
```

```yaml
services:
  api:
    environment:
      - DATABASE_URL=${DATABASE_URL}
```

### Desde archivo env_file

```yaml
services:
  api:
    env_file:
      - .env
      - .env.local
```

## Orden de inicio

Docker Compose automáticamente:

1. Crea la red `app-network`
2. Crea los volúmenes
3. Inicia `db` y `redis` (sin dependencias)
4. Espera healthcheck de `db`
5. Inicia `api` (que depende de `db`)

## Limpieza completa

```bash
docker-compose down -v --rmi all
```

## Comparación: Sin vs Con Docker Compose

| Sin Compose                    | Con Compose             |
|--------------------------------|-------------------------|
| 5+ comandos                    | 1 comando               |
| Sin healthchecks automáticos   | Healthchecks integrados |
| Redes manuales                 | Redes automáticas       |
| Variables de entorno dispersas | Todo en un archivo      |

## Lecciones clave

1. ✅ Define todos los servicios en un archivo
2. ✅ Usa `depends_on` con `condition` para orquestar inicio
3. ✅ Healthchecks aseguran que los servicios estén listos
4. ✅ Los volúmenes persisten datos entre reinicios
5. ✅ Las redes permiten comunicación por nombre de servicio

BONUS: Los servicios se pueden escalar horizontalmente (es decir, más copias), ideal para testear concurrencia y
verificar que realmente tengamos aplicaciones "stateless"
