# Frontend — Selector de Lugares

Aplicación web desarrollada con **React** y **Vite** que permite explorar lugares disponibles, gestionar usuarios y armar o modificar la lista de lugares favoritos de cada usuario, conectándose a la API REST del backend alojada en **Render**.

## Despliegue y conexión con el backend

- **Frontend (Vercel):** desplegado en **Vercel** (`https://frontend-lugares-...vercel.app`).
- **Backend y base de datos (Render):** consume la API en `https://backend-lugares.onrender.com` (respaldada por **PostgreSQL** en **Render**).
- **Variable de entorno:** utiliza `VITE_API_URL` como URL base de la API y recurre a `http://localhost:3000` como respaldo en desarrollo local (`src/http.js`).

> **Nota:** si el backend en el plan gratuito de Render estuvo inactivo, la primera carga de datos o acción puede demorar unos segundos mientras despierta el servicio.

## Funcionalidades principales

- **Gestión de usuarios:** listar usuarios, crear nuevos usuarios (validando nombre no vacío y unicidad en el backend) y eliminar usuarios.
- **Lugares favoritos por usuario:** consultar los lugares guardados del usuario activo, agregar lugares a favoritos y quitarlos, persistiendo los cambios en PostgreSQL a través de la API.
- **Catálogo de lugares disponibles:** visualizar todos los lugares disponibles obtenidos desde el backend (`GET /lugares`).
- **Ordenamiento por cercanía geográfica:** calcula distancias mediante la fórmula de Haversine (`src/ubicacion.js`) a partir de coordenadas (`lat`, `lon`) para ordenar lugares según ubicación.

## Tecnologías utilizadas

- **React (`^18.2.0`) + React DOM (`^18.2.0`):** construcción de la interfaz de usuario y manejo de estado.
- **Vite (`^4.4.5`) + `@vitejs/plugin-react`:** servidor de desarrollo rápido y empaquetado para producción (`dist/`).
- **Fetch API nativa (`src/http.js`):** comunicación HTTP (`GET`, `POST`, `DELETE`) con los endpoints del backend.
- **ESLint (`eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`):** control de calidad y buenas prácticas de código en desarrollo.

## Estructura del proyecto

frontend-lugares/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── BarraProgreso.jsx
│   │   ├── ConfirmacionEliminacion.jsx
│   │   ├── Error.jsx
│   │   ├── Lugares.jsx
│   │   ├── LugaresDisponibles.jsx
│   │   └── Modal.jsx
│   ├── App.jsx
│   ├── http.js
│   ├── index.css
│   ├── main.jsx
│   └── ubicacion.js
├── index.html
├── package.json
└── vite.config.js

## Variables de entorno y ejecución en local

1. **Instalar dependencias:**
   `npm install`

2. **Configurar variable de entorno (opcional en local):**
   Si querés apuntar a otro host distinto de `http://localhost:3000` (o probar contra Render), podés crear un archivo `.env` en la raíz con:
   - `VITE_API_URL=http://localhost:3000`

3. **Levantar el servidor de desarrollo:**
   `npm run dev`

4. **Generar build de producción:**
   `npm run build`