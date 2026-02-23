# Ejercicio 3: Ephemeral vs Volumes

## Objetivo

Entender la diferencia entre datos efímeros (se pierden) y datos persistentes (se conservan).

## El Problema

Los contenedores son **efímeros** por naturaleza:

- Cuando eliminas un contenedor, **todos sus datos desaparecen**
- Esto es un problema para: bases de datos, logs, uploads de usuarios, etc.

## Archivos del ejercicio

```
ejercicio-3/
├── index.js      # Script que lee/escribe archivos
├── package.json
└── Dockerfile
```

## Experimento 1: Datos Efímeros (sin volumen)

### Paso 1: Construir la imagen

```bash
cd ejercicio-3
docker build -t ejercicio-3-efimero .
```

### Paso 2: Escribir datos

```bash
docker run --name contenedor-efimero ejercicio-3-efimero escribir "Primer mensaje"
```

### Paso 3: Eliminar el contenedor

```bash
docker rm -f contenedor-efimero
```

### Paso 4: Crear nuevo contenedor y leer

```bash
docker run --name contenedor-efimero-2 ejercicio-3-efimero leer
```

🔴 **Resultado**: `❌ No existe el archivo de log`

**Los datos se perdieron porque estaban dentro del contenedor.**

---

## Experimento 2: Datos Persistentes (con volumen)

### Escribir datos con volumen

```bash
docker run --name contenedor-persistente \
  -v mis-datos:/app/data \
  ejercicio-3-efimero escribir "Mensaje persistente"
```

NOTA: mis-datos es un volumen que creamos nosotros en el momento

### Verificar que se guardó (esto corre OTRO contenedor!)

```bash
docker run --name contenedor-verificador \
  -v mis-datos:/app/data \
  ejercicio-3-efimero leer
```

### Eliminar los contenedores

```bash
docker rm -f contenedor-persistente contenedor-verificador
```

### Crear NUEVO contenedor con el MISMO volumen

```bash
docker run -v mis-datos:/app/data \
  ejercicio-3-efimero leer
```

✅ **Resultado**: El mensaje sigue ahí!

```bash
docker run -v mis-otros-datos:/app/data \
  ejercicio-3-efimero leer
```

---

## Visualización de volúmenes

```bash
# Listar volúmenes
docker volume ls

# Inspeccionar un volumen
docker volume inspect mis-datos

```

## Tipos de volúmenes

| Tipo         | Sintaxis                        | Persistencia                          | Caso de uso          |
|--------------|---------------------------------|---------------------------------------|----------------------|
| Anonymous    | (ninguna)                       | Solo mientras el contenedor existe    | Datos temporales     |
| Named Volume | `-v nombre:/ruta`               | Persiste hasta eliminarlo manualmente | Bases de datos, logs |
| Bind Mount   | `-v /ruta/host:/ruta/container` | Persiste en el host                   | Desarrollo, configs  |

## Más experimentos

### Bind Mount (montar directorio local)

```bash
mkdir -p docker-data

docker run -v ./docker-data:/app/data \
  ejercicio-3-efimero escribir "Desde mi máquina"

# Verificar en tu máquina:
cat ./docker-data/log.txt
```

### Escribir múltiples mensajes

```bash
docker run --rm -v mis-datos:/app/data ejercicio-3-efimero escribir "Mensaje 1"
docker run --rm -v mis-datos:/app/data ejercicio-3-efimero escribir "Mensaje 2"
docker run --rm -v mis-datos:/app/data ejercicio-3-efimero escribir "Mensaje 3"

# Ver todos
docker run --rm -v mis-datos:/app/data ejercicio-3-efimero leer
```

Notea: El comando --rm elimina el contenedor después de correr.

## Limpieza

```bash
docker rm -f $(docker ps -aq --filter "ancestor=ejercicio-3-efimero")
docker rmi ejercicio-3-efimero
docker volume rm mis-datos
```

NOTA:

```bash
docker ps --help
#-a, --all             Show all containers (default shows just running)
#-q, --quiet           Only display container IDs
``` 

## Lección clave

Todo dato importante que se quiera persistir entre sesiones DEBE estar en un volumen.

- 🗃️ Bases de datos → `-v db-data:/var/lib/postgresql/data`
- 📝 Logs → `-v logs:/app/logs`
- 📁 Uploads → `-v uploads:/app/uploads`

Esta también es la base de hacer aplicaciones STATELESS y escalables.
Podemos tener 10000 contenedores corriendo al mismo tiempo, pero si cada uno escribe en *su* filesystem, los datos se
pierden. Con un volumen, todos los contenedores comparten los mismos datos.

Otra nota: En general las bases de datos en producción son PaaS, es decir no nos conectamos a una base de datos de docker si no a una manejada por un proveedor cloud como AWS, Google, Azure, etc.
Pero para ambientes efímeros donde los datos tienen un ciclo corto de vida, es útil esta técnica.
