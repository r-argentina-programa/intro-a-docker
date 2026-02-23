# Ejercicio 0: Ejecución Básica

## Objetivo
Ejecutar un proceso sin tener Node.js instalado localmente.

## Concepto Clave
Las imágenes de Docker son entornos portátiles. Docker descarga automáticamente lo que necesita.

## Comando

```bash
docker run node:20-alpine node -e "console.log('Hola mundo')"
```

## ¿Qué sucede cuando ejecutas esto?

1. **Primera vez**: Docker descarga la imagen `node:20-alpine` desde Docker Hub (docker image rm node:20-alpine para eliminarla luego de haber parado y removido el contenedor)
2. **Crea un contenedor** efímero
3. **Ejecuta** el comando Node.js
4. **Muestra** "Hola Mundo" en la terminal
5. **Elimina** el contenedor automáticamente (porque termina el proceso)

Nota: DockerHub es un repositorio de imágenes de Docker como `npmjs.com` es un repositorio de paquetes de Node.js.
Importante: Pueden haber otros repositorios de imágenes de Docker, como `quay.io` o `ghcr.io` (github) o incluso propios.

## Variantes para experimentar

### Ejecutar un script más complejo
```bash
docker run node:20-alpine node -e "console.log('¡Hola desde Argentina Programa!'); console.log('Node version:', process.version)"
```

### Entrar al shell del contenedor
```bash
docker run -it node:20-alpine sh
```
Dentro puedes ejecutar `node -v`, `npm -v` y verificar que todo funciona.

### Ejecutar sin tener que escribir "node"
```bash
docker run node:20-alpine -e "console.log('Atajo!')"

```

`node:20-alpine` tiene `node` configurado como su CMD, es decir que cualquier argumento se interpreta como un comando para `node`.
https://hub.docker.com/hardened-images/catalog/dhi/node/images/node%2Falpine-3.22%2F20/sha256-33cfd800b78d59cf0b7b8721f23c36831ac903c093bfe304224906443927bc89/specifications

## Cosas importantes

1. ¿Necesitaste instalar Node.js en tu máquina? ❌ No
2. ¿Cuánto tardó la primera ejecución vs la segunda? ¿Por qué?
3. ¿Qué versión de Node.js estás usando dentro del contenedor? Y en tu PC?

## Limpieza

Para ver las imágenes descargadas:
```bash
docker images
```

Para eliminar la imagen (ahorra espacio):
```bash
docker rmi node:20-alpine
```
