# 🎬 CineVortex - Sistema de Compra de Entradas de Cine

Sistema web moderno para la compra de entradas de películas en cartelera, desarrollado con React, TypeScript y PrimeReact.

## 🚀 Tecnologías

- **React 18+** con TypeScript
- **Vite** - Build tool
- **PrimeReact** - Librería de componentes UI
- **React Router** - Navegación
- **Axios** - Cliente HTTP
- **React Hook Form + Zod** - Gestión y validación de formularios
- **React Hot Toast** - Notificaciones
- **JWT Decode** - Manejo de tokens
- **Date-fns** - Gestión de fechas

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── api/                  # Configuración de axios y servicios
│   ├── components/           # Componentes reutilizables
│   │   ├── common/          # Componentes base (Button, Input, etc)
│   │   ├── layout/          # Layout, Navbar, Footer
│   │   ├── movies/          # Componentes de películas
│   │   ├── purchases/       # Componentes de compras
│   │   └── admin/           # Componentes de administración
│   ├── context/             # Context API (AuthContext, etc)
│   ├── hooks/               # Custom hooks
│   ├── pages/               # Páginas/Vistas
│   │   ├── public/         # Páginas públicas
│   │   ├── user/           # Páginas de usuario autenticado
│   │   └── admin/          # Panel de administración
│   ├── routes/              # Configuración de rutas
│   ├── types/               # TypeScript types/interfaces
│   └── utils/               # Funciones auxiliares
```

## 🔧 Instalación

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🌐 Variables de Entorno

El proyecto utiliza archivos `.env.development` y `.env.production`:

```env
# Microservicio de Usuarios
VITE_API_USERS_URL=http://localhost:8082/api

# Microservicio Core
VITE_API_CORE_URL=http://localhost:8085/api

# Código para registro de admins
VITE_ADMIN_REGISTER_CODE=CINEVORTEX2026

# Precio de ticket
VITE_TICKET_PRICE=15000
```

## 👤 Tipos de Usuario

### Usuario Regular (USER)
- Ver catálogo de películas
- Comprar entradas (requiere registro/login)
- Ver historial de compras
- Ver tickets con código QR

### Administrador (ADMIN)
- Gestión completa de películas (CRUD)
- Consultar usuarios registrados
- Desactivar usuarios
- Ver reporte de compras

## 🎨 Tema

El proyecto utiliza **PrimeReact** con el tema **Lara Dark Blue**, personalizado con colores temáticos de cine:
- Primario: Rojo oscuro (#DC2626)
- Secundario: Dorado (#FCD34D)
- Fondo: Oscuro (#111827)

## 🔒 Seguridad

- Autenticación mediante JWT
- Rutas protegidas con Guards
- Validación de roles (USER/ADMIN)
- Tokens en localStorage con validación de expiración
- Código de acceso para registro de administradores

## 📡 API Backend

El frontend consume dos microservicios:

- **MS-USERS** (puerto 8082): Autenticación y gestión de usuarios
- **MS-CORE** (puerto 8085): Películas, compras y tickets

Ver documentación completa en: `/Users/felipealvarezbenitez/Documents/vortexbird/proyecto/contexto/referencia-rapida-api.md`

## 🛣️ Rutas Principales

Ver documentación completa en: [ROUTING.md](./ROUTING.md)

### Públicas (Sin autenticación)
- `/` - Home
- `/movies` - Catálogo de películas
- `/movies/:id` - Detalle de película
- `/login` - Iniciar sesión
- `/register` - Registro de usuario
- `/admin/register` - Registro de administrador

### Protegidas (Requieren autenticación)
- `/purchase/:id` - Compra de entradas
- `/purchase-confirmation/:id` - Confirmación con tickets y QR
- `/profile` - Perfil de usuario
- `/purchases` - Historial de compras

### Admin (Requieren rol ADMIN)
- `/admin` - Dashboard
- `/admin/movies` - Gestión de películas
- `/admin/users` - Gestión de usuarios
- `/admin/purchases` - Reporte de compras

## 🎯 Características Principales

### ✅ Implementadas (Fases 1-15)
- ✅ Catálogo de películas con filtros (género, estado, búsqueda)
- ✅ Autenticación completa (Login/Register/Admin Register)
- ✅ Compra de múltiples tickets por transacción
- ✅ Generación automática de tickets con código QR
- ✅ Sistema de rutas con protección (PrivateRoute, AdminRoute)
- ✅ Diseño responsive y moderno con PrimeReact
- ✅ Notificaciones en tiempo real (React Hot Toast)
- ✅ Validación de formularios robusta (React Hook Form + Zod)
- ✅ Manejo de errores centralizado (Axios interceptors)
- ✅ Context API para gestión de estado global
- ✅ Custom hooks (useAuth, useMovies, usePurchases)

### 🚧 En Desarrollo (Fases 16-20)
- 🚧 Páginas de usuario (Perfil, Historial de compras)
- 🚧 Panel de administración completo
- 🚧 Gestión de películas (CRUD para admins)
- 🚧 Gestión de usuarios (Admin)
- 🚧 Reportes de compras (Admin)
- 🚧 Testing y ajustes finales

## 📝 Próximas Fases

Ver lista completa de tareas pendientes en el archivo de planificación del proyecto.

## 👨‍💻 Desarrollo

Desarrollado como parte del MVP de CineVortex para salas de cine en Colombia.

**Versión**: 1.0.0  
**Fecha**: Febrero 2026
