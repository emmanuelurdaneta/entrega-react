# Nova Shop — Proyecto final React

E-commerce hecho con React + Vite, Firebase Firestore y Firebase Authentication.

## Funcionalidades

- **Inicio**: productos en oferta (consulta Firestore con `where('oferta', '==', true)`).
- **Productos**: catálogo completo, con selector de cantidad (limitado por stock) y botón "Agregar al carrito".
- **Nosotros**: equipo leído de la colección `equipo` de Firestore.
- **Carrito** (`CarritoContext`): agregar, eliminar, vaciar, aplicar cupón. Se persiste en `localStorage`.
- **Autenticación** (`AuthContext`): login y registro con Firebase Auth. La ruta `/gestion` está protegida.
- **Gestión** (solo usuarios autenticados):
  - Productos: alta, edición, listado y eliminación, con validaciones (nombre obligatorio, precio > 0, stock entero ≥ 0, URL de imagen válida).
  - Cupones: alta y eliminación (`codigo` + `descuento` %).
- Indicadores de carga y mensajes de error en todas las lecturas/escrituras.
- Diseño responsivo con flexbox (`flex-wrap`).

## Instalación local

Requisitos: Node 18+ y un proyecto de Firebase.

1. Clonar e instalar dependencias:

   ```bash
   npm install
   ```

2. En la consola de Firebase:
   - Crear una app web y copiar su configuración.
   - **Authentication → Sign-in method**: habilitar *Email/Password* y crear el usuario administrador.
   - **Firestore Database**: crearla y, para empezar, usar reglas como estas:

     ```
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /{col}/{doc} {
           allow read: if true;
           allow write: if request.auth != null && col in ['productos', 'cupones'];
         }
       }
     }
     ```

3. Copiar `.env.example` a `.env` y completar los valores `VITE_FIREBASE_*`.

4. Cargar datos iniciales en Firestore (`productos` y `cupones` también se pueden crear desde la sección Gestión; `equipo` se carga desde la consola de Firebase):

   | Colección   | Campos                                                                 |
   | ----------- | ---------------------------------------------------------------------- |
   | `productos` | `nombre` (string), `precio` (number), `stock` (number), `imagen` (URL), `oferta` (boolean) |
   | `cupones`   | `codigo` (string, mayúsculas), `descuento` (number, 1–100)              |
   | `equipo`    | `nombre` (string), `rol` (string), `foto` (URL)                         |

5. Ejecutar:

   ```bash
   npm run dev       # http://localhost:5173
   npm run build     # build de producción en /dist
   npm run preview   # previsualizar el build
   ```

## Despliegue

- **Netlify**: build `npm run build`, publish `dist`. `public/_redirects` ya resuelve las rutas del SPA.
- **Vercel**: `vercel.json` ya incluye el rewrite.
- En ambos, cargar las variables `VITE_FIREBASE_*` en la configuración del sitio y agregar el dominio publicado en *Authentication → Settings → Authorized domains*.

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
# entrega-react
