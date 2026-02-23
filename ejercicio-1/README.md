# Ejercicio 1: Build Básico y .dockerignore

## Objetivo
Crear una imagen personalizada y prevenir la "fuga (leak) de archivos" innecesarios.

## El Problema

Sin un `.dockerignore`, Docker copia **TODO** el contenido de tu directorio al build context:
- Tu `node_modules` local (cientos de MB)
- Archivos `.git`
- Archivos `.env` con secretos
- Logs, archivos de IDE, etc.

Esto hace el build **lento** y puede causar **problemas de compatibilidad** (tu node_modules de Mac no funciona en Alpine Linux).

## Archivos del ejercicio

```
ejercicio-1/
├── index.js              # Aplicación simple con Express
├── package.json          # Dependencias
├── .dockerignore         # Archivos a EXCLUIR del build
├── Dockerfile            # Dockerfile correcto
└── Dockerfile.sin-dockerignore  # Para demostrar el problema
```

## Experimento 1: Sin .dockerignore

Primero, instalamos dependencias localmente (para ver el problema):
```bash
cd sin-dockerignore
npm install
```

Ahora construimos SIN .dockerignore:
```bash
# Construir (observa el tiempo y el tamaño)
docker build -t ejercicio-1-malo .

# Ver el tamaño
docker images | grep ejercicio
```

🔴 **Problema**: El build context incluye tu `node_modules` local.

## Experimento 2: Con .dockerignore

```bash
# Construir con .dockerignore
# por default se usa Dockerfile así que no hace falta pasar el -f
docker build -t ejercicio-1-bueno .

# Comparar tamaños
docker images | grep ejercicio
```

## Ejecutar el contenedor

```bash
docker run -d -p 3123:3000 --name app-ejercicio-1 ejercicio-1-bueno

# Probar
docker logs app-ejercicio-1
curl http://localhost:3123 # o abrir en el navegador
curl http://localhost:3123/saludo/Estudiante # o abrir en el navegador
```

## Ver el build context

Para ver qué archivos se están enviando al daemon de Docker:
```bash
# Mostrar el tamaño del build context
docker build -t ejercicio-1-debug . --progress=plain 2>&1 | head -20
```

## Lección clave

El `.dockerignore` es **obligatorio** para proyectos reales. Evita:
1. ✅ Builds lentos
2. ✅ Imágenes hinchadas
3. ✅ Fugas de archivos sensibles (.env)
4. ✅ Conflictos de plataforma (macOS vs Linux)

## Limpieza

```bash
docker stop app-ejercicio-1
docker rm app-ejercicio-1
docker rmi ejercicio-1-malo ejercicio-1-bueno
```
