# Ejercicio 5: ARGs vs ENVs (The History Leak)

## Objetivo
Mantener secretos fuera de las capas de la imagen.

## El Problema

Los valores de `ARG` quedan grabados en el historial de la imagen **para siempre**.
Cualquier persona con acceso a `docker history` puede ver los secretos.

## Archivos del ejercicio

```
ejercicio-5/
├── package.json
├── index.js           # App que usa SECRET_KEY
├── Dockerfile         # ✅ Dockerfile correcto (sin ARG para secretos)
└── Dockerfile.leak    # ❌ Dockerfile que filtra secretos
```

## Experimento 1: El Dockerfile Incorrecto (Leak)

### Construir con un secreto

```bash
cd ejercicio-5

docker build -f Dockerfile.leak --build-arg SECRET_KEY=supersecreto123 -t ejercicio-5-leak .
```

### Ver el secreto expuesto

```bash
docker history ejercicio-5-leak
```

Se ve algo como:
```
IMAGE          CREATED          CREATED BY                                      SIZE
abc123def456   10 seconds ago   CMD ["node", "index.js"]                        0B
def456abc123   11 seconds ago   EXPOSE map[3000/tcp:{}]                         0B
789abc123def   12 seconds ago   COPY . . # SECRET_KEY=supersecreto123           1.2kB
...
```

🔴 **PROBLEMA**: El secreto está visible en el historial de la imagen.

Si haces `docker push`, cualquiera puede ver el secreto con `docker history`.

## Experimento 2: El Dockerfile Correcto

### Construir sin exponer secretos

```bash
docker build -t ejercicio-5-seguro .
```

### Pasar el secreto en runtime

```bash
docker run -d -p 3123:3000 -e SECRET_KEY=mi_secreto_seguro --name app-segura ejercicio-5-seguro
```

NOTA: Si revisamos en docker desktop, vamos a ver que los secretos son visibles en los env vars.
Alternativas seguras: Usar vaults de secretos como AWS Secrets Manager y limitar quién tiene acceso a los ambientes de prod.

### Verificar que funciona

```bash
curl http://localhost:3123
```

### Verificar que NO hay secreto en el historial

```bash
docker history ejercicio-5-seguro
# No hay rastro del secreto
```

## Comparación

| Método | ¿Secreto visible en history? | ¿Seguro para producción? |
|--------|------------------------------|--------------------------|
| `ARG` + build | ✅ Sí, visible | ❌ No                     |
| `ENV` en runtime | ❌ No visible | ✅ Sí(*)                  |

(*) Seguro si limitas quién tiene acceso a los ambientes de producción y además si pasás los secretos desde una fuente como AWS Secrets Manager.

## Casos de uso correctos

### ARG (build-time, NO para secretos)
```dockerfile
ARG NODE_VERSION=20
FROM node:${NODE_VERSION}-alpine

ARG APP_VERSION
ENV APP_VERSION=${APP_VERSION}
```

Uso:
```bash
docker build --build-arg APP_VERSION=2.0.0 -t mi-app .
```

### ENV (runtime, para secretos)
```bash
docker run -e DATABASE_URL=postgres://... -e API_KEY=xxx mi-app
```

## Lección clave

> ⚠️ **NUNCA uses ARG para secretos.** Los valores ARG son visibles permanentemente en `docker history`.

**Flujo correcto:**
1. `ARG` solo para versiones, números de puerto, rutas (no sensibles)
2. `ENV` en runtime (`docker run -e`) para secretos
3. Usa Docker Secrets (Swarm) o Kubernetes Secrets para producción

ARG Build time (construcción)
ENV Runtime (ejecución) (process.env)

docker build --build-arg
docker run -e

## Limpieza

```bash
docker rm -f app-segura
docker rmi ejercicio-5-leak ejercicio-5-seguro
```
