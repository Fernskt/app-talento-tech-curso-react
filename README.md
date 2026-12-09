# TalentoTech Store

E-commerce de perfumería construido con React y Firebase como proyecto final del curso React JS de Talento Tech.

## Funcionalidades

- **Catálogo** con datos en tiempo real desde Firestore, scroll infinito de a 20 productos, botones "Cargar más" / "Ver menos" y buscador por nombre o marca.
- **Detalle de producto** que se actualiza solo cuando cambia en Firestore.
- **Carrito** global con Context API: agregar, quitar y vaciar.
- **Autenticación** con Firebase Authentication (registro, login, logout), roles y rutas protegidas.
- **Panel de administración** (solo rol `admin`): CRUD de productos con imágenes en Imgbb, modal de confirmación para eliminar y gestión de cupones.
- **Diseño responsivo** con React-Bootstrap y styled-components, modo claro/oscuro, íconos con React Icons, notificaciones con React Toastify.
- **SEO y accesibilidad**: títulos y metas dinámicos con React Helmet Async, etiquetas ARIA.

## Requisitos

- Node.js 20 o superior
- Un proyecto de Firebase con Firestore y Authentication (correo/contraseña) habilitados
- Una API key de [Imgbb](https://api.imgbb.com/) para subir imágenes

## Instalación

```bash
git clone <url-del-repositorio>
cd app-TalentoTech
npm install
cp .env.example .env
```

Completá `.env` con tu key de Imgbb:

```
VITE_API_IMGBB_KEY=tu_api_key_de_imgbb
```

Las credenciales web de Firebase están en `src/firebase/config.js`. Reemplazalas por las de tu proyecto si usás otro.

## Ejecución

```bash
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # build de producción en dist/
npm run preview   # sirve el build localmente
npm run lint
```

## Datos en Firestore

| Colección   | Uso |
|-------------|-----|
| `products`  | Catálogo (`name`, `brand`, `price`, `status`, `image`, `perfume_img`, `active`, `featured`, …) |
| `equipo`    | Integrantes mostrados en el footer (`nombre`, `rol`, `linkedinURL`, `fotoURL`) |
| `cupones`   | Cupones de descuento (`codigo`, `descuento`) |
| `usuarios`  | Roles: documento con ID = UID del usuario y campo `rol: "admin"` |

Para cargar el catálogo inicial desde `products.json` y el equipo:

```bash
node seed-products.mjs ./products.json
node seed-equipo.mjs
```

Requieren `serviceAccountKey.json` (Firebase Console → Configuración del proyecto → Cuentas de servicio). Ese archivo es secreto y está en `.gitignore`.

### Crear un administrador

1. En Authentication, creá un usuario con correo y contraseña.
2. En Firestore, creá el documento `usuarios/<UID del usuario>` con el campo `rol` = `admin`.

## Rutas

| Ruta | Acceso |
|------|--------|
| `/`, `/productos`, `/destacados`, `/producto/:id`, `/carrito` | Público |
| `/login`, `/registro` | Público |
| `/perfil` | Usuario autenticado |
| `/alta` (gestión de productos), `/admin/cupones` | Solo `admin` |

## Despliegue

El build es estático. En Netlify o Vercel usá `npm run build` con directorio de salida `dist`. Cargá `VITE_API_IMGBB_KEY` como variable de entorno. `public/_redirects` ya contiene la regla de SPA para Netlify.

## Tecnologías

React 19, Vite, React Router, Firebase (Firestore y Auth), React-Bootstrap, styled-components, React Icons, React Helmet Async, React Toastify.
