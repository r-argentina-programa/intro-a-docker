# Dockerfile CORRECTO (para usar con .dockerignore)
FROM node:20-alpine

WORKDIR /app

# Copia solo package.json primero
COPY package*.json ./

# Instala dependencias
RUN npm install

# Luego copia el resto del código
COPY .. .

EXPOSE 3000

CMD ["node", "index.js"]
