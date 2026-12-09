# Nova Shop — Proyecto final React

E-commerce hecho con React + Vite, Firebase Firestore y Firebase Authentication.

## Qué podés hacer en el sitio

- **Inicio**: ver los productos en oferta del momento.
- **Productos**: recorrer todo el catálogo, elegir la cantidad y agregar al carrito.
- **Nosotros**: conocer al equipo de la tienda.
- **Carrito**: ver lo que elegiste, quitar productos, vaciar el carrito y aplicar un cupón de descuento.
- **Ingresar / Registrarse**: crear una cuenta o iniciar sesión con tu email y contraseña.
- **Gestión** (solo con sesión iniciada): agregar, editar y eliminar productos, y crear o eliminar cupones.
- Se adapta a celulares, tablets y computadoras.

## Instalación local

Requisitos: Node 18+ y un proyecto de Firebase.

1. Clonar e instalar dependencias:

   ```bash
   npm install
   ```

2. Copiar `.env.example` a `.env` y completar los valores `VITE_FIREBASE_*`.

3. Cargar datos iniciales en Firestore (`productos` y `cupones` también se pueden crear desde la sección Gestión; `equipo` se carga desde la consola de Firebase):

   | Colección   | Campos                                                                 |
   | ----------- | ---------------------------------------------------------------------- |
   | `productos` | `nombre` (string), `precio` (number), `stock` (number), `imagen` (URL), `oferta` (boolean) |
   | `cupones`   | `codigo` (string, mayúsculas), `descuento` (number, 1–100)              |
   | `equipo`    | `nombre` (string), `rol` (string), `foto` (URL)                         |

4. Ejecutar:

   ```bash
   npm run dev       # http://localhost:5173
   npm run build     # build de producción en /dist
   npm run preview   # previsualizar el build
   ```

## Probar en local con Docker (sin Firebase)

Levanta el sitio, una API propia y una base Postgres con datos de ejemplo. No hace falta cuenta de Firebase ni archivo `.env`.

```bash
docker compose up --build
```

Abrir http://localhost:8080 e ingresar con:

- **Usuario:** `admin@novashop.local`
- **Clave:** `admin123`

Cupones de ejemplo para el carrito: `BIENVENIDO10` y `NOVA20`.

Para borrar los datos locales y empezar de cero: `docker compose down -v`.

> En producción el sitio usa Firebase (Firestore + Authentication). El modo local se activa solo con Docker.

## Estructura

```
src/
  firebase/config.js      # inicialización de Firebase
  services/               # acceso a Firestore (productos, cupones, equipo)
  context/                # AuthContext, CarritoContext
  hooks/useAsync.js       # carga / error / datos
  components/             # Layout, ItemListContainer, ProtectedRoute, admin/*
  pages/                  # Inicio, Productos, Nosotros, Carrito, Login, Gestion
```