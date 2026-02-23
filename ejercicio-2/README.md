# Ejercicio 2: Layer Cache (Eficiencia)

## Objetivo
Demostrar cómo el orden de las instrucciones en el Dockerfile afecta la velocidad de los builds.

## El Concepto: Capas (Layers)

Cada instrucción en un Dockerfile crea una **capa**:
```
FROM node:20-alpine     → Capa 1 (base image)
WORKDIR /app            → Capa 2 (metadata)
COPY package*.json ./   → Capa 3 (archivos copiados)
RUN npm install         → Capa 4 (dependencias instaladas)
COPY . .                → Capa 5 (código fuente)
CMD ["node", "index.js"]→ Capa 6 (metadata)
```

**Regla de Oro**: Docker cachea cada capa. Si una capa no cambió, reutiliza el cache.

## Archivos del ejercicio

```
ejercicio-2/
├── index.js              # App con 3 dependencias (pesadas)
├── package.json          # Express + Lodash + Moment
├── .dockerignore         
├── Dockerfile            # ✅ Dockerfile EFICIENTE
└── Dockerfile.ineficiente # ❌ Dockerfile LENTO
```

## Experimento 1: El Dockerfile Ineficiente

```bash
cd ejercicio-2

# Primer build
docker build -f Dockerfile.ineficiente -t ejercicio-2-lento .
```

Ahora **cambia algo en index.js** (por ejemplo, modifica el mensaje):
```bash
# Segundo build - observa que VUELVE a ejecutar npm install
docker build -f Dockerfile.ineficiente -t ejercicio-2-lento .
```

🔴 **Problema**: `COPY . .` copia todo antes de `npm install`. Si cambias el código, el cache se invalida.

## Experimento 2: El Dockerfile Eficiente

```bash
# Primer build
docker build -t ejercicio-2-rapido .
```

Ahora **cambia algo en index.js**:
```bash
# Segundo build - observa que omite npm install (usa cache)
docker build -t ejercicio-2-rapido .
```

✅ **Resultado**: Solo reconstruye desde `COPY . .` onwards. `npm install` se salta.

## Ver el cache en acción

```bash
# Construir con salida detallada
docker build -t ejercicio-2-rapido . --no-cache

# Construir de nuevo (debería usar cache)
docker build -t ejercicio-2-rapido .

Nota: Se van a ver mensajes que empieezan con `CACHE` que significa que están cacheados
```

## La Regla de Oro

**Ordena las instrucciones de menos frecuente a más frecuente:**

1. `FROM` - casi nunca cambia
2. `WORKDIR` - casi nunca cambia
3. `COPY package*.json` - cambia poco
4. `RUN npm install` - depende de ↑
5. `COPY . .` - cambia seguido ⚡
6. `CMD` - casi nunca cambia

## Ejecutar para probar

```bash
docker run -d -p 3000:3000 --name layer-test ejercicio-2-rapido
curl http://localhost:3000/info
```

## Limpieza

```bash
docker stop layer-test
docker rm layer-test
docker rmi ejercicio-2-lento ejercicio-2-rapido
```
