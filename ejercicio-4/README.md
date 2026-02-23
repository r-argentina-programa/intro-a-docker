# Ejercicio 4: Network y DNS (Service Discovery)

## Objetivo
Conectar un "Frontend" a un "Backend" usando redes personalizadas.

## El Truco

Los contenedores en la misma red personalizada se comunican por **nombre del contenedor**.

❌ Incorrecto: `fetch('http://localhost:3000')`
✅ Correcto: `fetch('http://api-service:3000')`

## Archivos del ejercicio

```
ejercicio-4/
├── package.json
├── server.js        # Backend API
├── client.js        # Cliente que hace peticiones
└── Dockerfile
```

## Experimento 1: Sin Network (no funciona)

```bash
cd ejercicio-4
docker build -t ejercicio-4-api .

# Intentar conectar dos contenedores SIN red personalizada
docker run -d --name backend -p 3123:3000 ejercicio-4-api

# El cliente no puede resolver "backend"
docker run --rm ejercicio-4-api node client.js
# Error: getaddrinfo ENOTFOUND backend
```

NOTA: Útil para saber qué programa escucha en cierto puerto
`lsof -i :3000`

## Experimento 2: Con Network (funciona)

### Crear una red personalizada

```bash
docker network create lab-net
```

### Ejecutar backend en la red

```bash
docker run -d --name api-service --network lab-net -p 3123:3000 ejercicio-4-api
```

### Verificar conectividad

```bash
# Desde otro contenedor en la MISMA red
docker run --rm --network lab-net ejercicio-4-api node client.js
```

### Probar DNS automático

```bash
# Entrar a un contenedor en la red
docker run -it --rm --network lab-net alpine sh

# Dentro del contenedor:
ping api-service
# ¡Funciona! El nombre se resuelve automáticamente

nslookup api-service
# Muestra la IP del contenedor backend

exit
```

## Service Discovery

Docker asigna automáticamente direcciones IP y entradas DNS:

| Característica | Bridge default     | Red personalizada |
|----------------|--------------------|-------------------|
| DNS automático | ❌ No               | ✅ Sí |
| Comunicación por nombre | ❌ Sólo IP          | ✅ Por nombre |
| Aislamiento | ❌ Todos conectados | ✅ Solo contenedores en la red |

El bridge default es la red que Docker crea automáticamente cuando instalas Docker. Es la red por defecto que usan los contenedores si no especificás otra cosa.

## Inspeccionar la red

```bash
docker network inspect lab-net
```

Verás los contenedores conectados con sus IPs.

## Múltiples servicios

```bash
# Crear más servicios en la misma red
docker run -d --name redis --network lab-net redis:alpine

# Ahora api-service puede conectar a:
# - redis:6379
```

## Limpieza

```bash
docker rm -f api-service redis
docker network rm lab-net
docker rmi ejercicio-4-api
```

## Lecciones clave

1. ✅ Usá redes personalizadas para comunicación entre contenedores
2. ✅ Nombrá contenedores con `--name` para DNS automático
3. ✅ Nunca uses `localhost` para comunicación entre contenedores
4. ✅ Una red por aplicación/grupo de microservicios
