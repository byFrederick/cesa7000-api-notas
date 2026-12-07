# Imagen base oficial y ligera, con la versión de Node que pide el README
FROM node:24-alpine

WORKDIR /app

# Primero las dependencias: esta capa solo se reconstruye si cambia package*.json
COPY package*.json ./
RUN npm ci --omit=dev

# Después el código, que es lo que más cambia
COPY src ./src

# No ejecutar como root
USER node

EXPOSE 3000
CMD ["node", "src/server.js"]
