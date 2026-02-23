# Ejercicio 7: Healthchecks

## Objetivo
Enseñar al orquestador cómo monitorear la aplicación.

## El Problema

Un contenedor con estado "Up" solo significa que el proceso inició.
Un estado "Healthy" significa que la aplicación realmente responde.

## Archivos del ejercicio

```
ejercicio-7/
├── package.json
├── server.js        # Backend simple
├── client.js        # Cliente para probar conexión
└── Dockerfile
```

## Dockerfile SIN Healthcheck

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

### Probar el estado sin healthcheck

```bash
docker build -t ejercicio-7-nohealth .
docker run -d --name sin-health -p 3000:3000 ejercicio-7-nohealth

# Ver estado
docker ps
# STATUS: Up 2 seconds
```

El problema: Si la app se queda "colgada", Docker no lo sabe.

## Dockerfile CON Healthcheck

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/ || exit 1

CMD ["node", "server.js"]
```

### Parámetros del Healthcheck

| Parámetro | Valor por defecto | Descripción |
|-----------|------------------|-------------|
| `--interval` | 30s | Frecuencia de chequeo |
| `--timeout` | 30s | Tiempo máximo de respuesta |
| `--start-period` | 0s | Tiempo de gracia al inicio |
| `--retries` | 3 | Intentos antes de "unhealthy" |

### Probar el estado con healthcheck

```bash
docker build -t ejercicio-7-health .
docker run -d --name con-health -p 3001:3000 ejercicio-7-health

# Esperar unos segundos y verificar
docker ps
# STATUS: Up 10 seconds (healthy)

# Inspeccionar el healthcheck
docker inspect --format='{{json .State.Health}}' con-health | jq
```

## Experimento: Simular fallo

```bash
# Entrar al contenedor y "romper" la app
docker exec -it con-health sh
# Dentro del contenedor:
kill 1  # Matar el proceso node

# Ver el estado cambiar
docker ps
# STATUS: Up 30 seconds (unhealthy)
```

## Comando healthcheck en docker run

```bash
docker run -d --name custom-health \
  --health-cmd="wget --spider http://localhost:3000/ || exit 1" \
  --health-interval=10s \
  --health-timeout=5s \
  --health-retries=3 \
  -p 3002:3000 \
  ejercicio-7-nohealth
```

## Ver logs del healthcheck

```bash
docker logs con-health 2>&1 | grep -i health
# O inspeccionar eventos:
docker events --filter event=health_status
```

## Limpieza

```bash
docker rm -f sin-health con-health custom-health
docker rmi ejercicio-7-nohealth ejercicio-7-health
```

## Lección clave

- ✅ Usa `HEALTHCHECK` en producción
- ✅ El endpoint de health debe ser liviano (`/health` o `/`)
- ✅ Configura `--start-period` para apps que tardan en iniciar
- ✅ Docker Swarm y Kubernetes usan esto para reiniciar contenedores fallidos