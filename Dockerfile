# Etapa 1: build. Las variables VITE_* se incrustan en el bundle en tiempo de build.
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

ARG VITE_BACKEND
ENV VITE_BACKEND=$VITE_BACKEND

COPY . .
RUN npm run build

# Etapa 2: servir estáticos con nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
