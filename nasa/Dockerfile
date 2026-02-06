# ---------- Etapa 1: Build Angular ----------
FROM node:18-alpine AS build

WORKDIR /app

# Copiar dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar proyecto completo
COPY . .

# Build en modo desarrollo (para pruebas locales)
RUN npm run build -- --configuration development

# ---------- Etapa 2: Servidor NGINX ----------
FROM nginx:alpine

# Copiar configuración de nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar build Angular a nginx
COPY --from=build /app/dist/nasa /usr/share/nginx/html

# Exponer puerto
EXPOSE 80

# Ejecutar Nginx
CMD ["nginx", "-g", "daemon off;"]
