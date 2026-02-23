# Ejercicios de Docker - Argentina Programa

Este repositorio contiene una serie de ejercicios prácticos para aprender Docker desde cero hasta un nivel intermedio-avanzado. Están diseñados para el curso de Argentina Programa (argentinaprograma.com).

## Objetivo

Aprender los conceptos fundamentales de Docker a través de la experimentación práctica. Cada ejercicio se enfoca en un concepto específico y permite comprobar los resultados de forma directa.

## Requisitos previos

- Docker instalado (versión 20.10 o superior)
- Docker Compose instalado (versión 2.0 o superior)
- Conocimientos básicos de JavaScript/Node.js
- Terminal o línea de comandos

## Estructura del repositorio

```
docker/
├── ejercicio-0/    # Ejecución básica sin instalación local
├── ejercicio-1/    # Build básico y .dockerignore
├── ejercicio-2/    # Layer Cache y eficiencia en builds
├── ejercicio-3/    # Datos efímeros vs volúmenes persistentes
├── ejercicio-4/    # Redes y Service Discovery
├── ejercicio-5/    # ARGs vs ENVs (seguridad)
├── ejercicio-6/    # Multi-Stage Builds y usuarios no-root
├── ejercicio-7/    # Healthchecks
└── ejercicio-8/    # Docker Compose
```

## Índice de ejercicios

| Ejercicio | Tema | Dificultad |
|-----------|------|------------|
| [Ejercicio 0](./ejercicio-0) | Ejecución básica de contenedores | Inicial |
| [Ejercicio 1](./ejercicio-1) | Creación de imágenes y .dockerignore | Básica |
| [Ejercicio 2](./ejercicio-2) | Optimización con Layer Cache | Básica |
| [Ejercicio 3](./ejercicio-3) | Persistencia de datos con volúmenes | Intermedia |
| [Ejercicio 4](./ejercicio-4) | Comunicación entre contenedores | Intermedia |
| [Ejercicio 5](./ejercicio-5) | Seguridad: ARGs vs ENVs | Intermedia |
| [Ejercicio 6](./ejercicio-6) | Imágenes profesionales (multi-stage) | Avanzada |
| [Ejercicio 7](./ejercicio-7) | Monitoreo con Healthchecks | Avanzada |
| [Ejercicio 8](./ejercicio-8) | Orquestación con Docker Compose | Avanzada |

## Cómo usar este material

1. **Seguir el orden**: Los ejercicios están pensados para realizarse en secuencia. Cada uno construye sobre conceptos anteriores.

2. **Leer el README**: Cada ejercicio incluye un archivo `README.md` con la explicación teórica y los comandos a ejecutar.

3. **Experimentar**: No limitarse a copiar los comandos. Modificar parámetros, cambiar valores y observar qué sucede.

4. **Limpiar al terminar**: Cada ejercicio incluye instrucciones de limpieza para no acumular contenedores e imágenes innecesarias.

## Conceptos que aprenderás

### Nivel básico
- Qué es una imagen y qué es un contenedor
- Ejecutar contenedores desde imágenes existentes
- Crear imágenes personalizadas con Dockerfile
- Construcción eficiente con capas (layers)
- El archivo .dockerignore

### Nivel intermedio
- Persistencia de datos con volúmenes
- Tipos de volúmenes (named, bind mounts)
- Redes personalizadas y DNS automático
- Comunicación entre contenedores
- Variables de entorno y seguridad

### Nivel avanzado
- Multi-stage builds para imágenes optimizadas
- Usuarios no-root para mayor seguridad
- Healthchecks para monitoreo de aplicaciones
- Orquestación con Docker Compose
- Buenas prácticas de producción

## Verificación del entorno

Antes de comenzar, verificar que Docker esté funcionando correctamente:

```bash
# Verificar versión de Docker
docker --version

# Verificar que el daemon está corriendo
docker run hello-world

# Verificar Docker Compose
docker-compose --version
```

## Recursos adicionales

- [Documentación oficial de Docker](https://docs.docker.com/)
- [Docker Hub](https://hub.docker.com/) - Registro de imágenes oficiales
- [Best practices for writing Dockerfiles](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)

## Licencia

Este material fue creado con fines educativos para el programa r/Argentina Programa (www.argentinaprograma.com).

---

**r/Argentina Programa**
