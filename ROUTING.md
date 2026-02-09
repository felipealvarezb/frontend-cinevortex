# 🛣️ Sistema de Rutas - CineVortex

## Estructura de Rutas

### 📂 Rutas Públicas (Sin autenticación requerida)

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `/` | `HomePage` | Página de inicio con hero y características |
| `/login` | `LoginPage` | Formulario de inicio de sesión |
| `/register` | `RegisterPage` | Registro de usuario normal |
| `/admin/register` | `AdminRegisterPage` | Registro de administrador (con código) |
| `/movies` | `MoviesPage` | Catálogo de películas con filtros |
| `/movies/:id` | `MovieDetailPage` | Detalle de una película específica |

---

### 🔒 Rutas Protegidas (Requieren autenticación)

Estas rutas están envueltas en `<PrivateRoute>`:

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `/purchase/:id` | `PurchasePage` | Formulario de compra de tickets |
| `/purchase-confirmation/:id` | `PurchaseConfirmationPage` | Confirmación con tickets y QR |
| `/profile` | `ProfilePage` | Perfil del usuario (FASE 16) |
| `/purchases` | `PurchasesPage` | Historial de compras (FASE 16) |

**Comportamiento:**
- Si el usuario NO está autenticado → Redirige a `/login`
- La ubicación original se guarda en el `state` para redirección posterior
- Muestra spinner mientras verifica la sesión

---

### 👑 Rutas de Administrador (Requieren rol ADMIN)

Estas rutas están envueltas en `<AdminRoute>`:

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `/admin` | `AdminDashboard` | Panel principal de administración (FASES 17-19) |
| `/admin/movies` | `AdminMoviesPage` | Gestión de películas (FASE 17) |
| `/admin/users` | `AdminUsersPage` | Gestión de usuarios (FASE 18) |
| `/admin/purchases` | `AdminPurchasesPage` | Reportes de compras (FASE 19) |

**Comportamiento:**
- Si el usuario NO está autenticado → Redirige a `/login`
- Si está autenticado pero NO es ADMIN → Muestra mensaje de acceso denegado
- Solo usuarios con `role: ADMIN` pueden acceder
- Muestra spinner mientras verifica permisos

---

### 🚫 Ruta 404 (No encontrada)

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `*` | `NotFoundPage` | Página 404 personalizada |

---

## 🛡️ Componentes de Protección

### PrivateRoute

```typescript
<PrivateRoute>
  <PurchasePage />
</PrivateRoute>
```

**Funcionalidad:**
1. Verifica si el usuario está autenticado
2. Muestra spinner durante verificación
3. Si NO está autenticado: Redirige a `/login` con `state.from`
4. Si está autenticado: Renderiza el componente hijo

**Archivo:** `src/components/router/PrivateRoute.tsx`

---

### AdminRoute

```typescript
<AdminRoute>
  <AdminMoviesPage />
</AdminRoute>
```

**Funcionalidad:**
1. Verifica si el usuario está autenticado
2. Verifica si el usuario tiene rol `ADMIN`
3. Muestra spinner durante verificación
4. Si NO está autenticado: Redirige a `/login`
5. Si está autenticado pero NO es admin: Muestra mensaje de error
6. Si es admin: Renderiza el componente hijo

**Archivo:** `src/components/router/AdminRoute.tsx`

---

## 🔄 Flujo de Navegación

### Usuario No Autenticado

```
Usuario intenta acceder a /purchase/1
    ↓
PrivateRoute detecta: !isAuthenticated
    ↓
Redirige a /login con state: { from: /purchase/1 }
    ↓
Usuario inicia sesión exitosamente
    ↓
AuthContext actualiza estado
    ↓
(Opcional) Redirige a state.from o a /
```

---

### Usuario Autenticado (No Admin)

```
Usuario USER intenta acceder a /admin/movies
    ↓
AdminRoute detecta: isAuthenticated = true, isAdmin = false
    ↓
Muestra mensaje: "No tienes permisos"
    ↓
Botón: "Volver al inicio"
```

---

### Usuario Admin

```
Usuario ADMIN accede a /admin/movies
    ↓
AdminRoute detecta: isAuthenticated = true, isAdmin = true
    ↓
Renderiza AdminMoviesPage
```

---

## 📱 Navegación en Navbar

El `Navbar` ya está configurado para mostrar enlaces dinámicamente:

**Usuario No Autenticado:**
- Películas
- Iniciar Sesión
- Registrarse

**Usuario Autenticado (USER):**
- Películas
- Mi Perfil
- Mis Compras
- Cerrar Sesión

**Usuario Autenticado (ADMIN):**
- Películas
- Panel Admin
- Mi Perfil
- Cerrar Sesión

---

## 🔐 Seguridad

### Token JWT
- Se verifica automáticamente en cada ruta protegida
- Si el token expira → Logout automático y redirección a `/login`
- Se maneja en `AuthContext` con `isValidToken()`

### Interceptores Axios
- Request interceptor: Adjunta token automáticamente
- Response interceptor: Maneja errores 401 con logout automático

### LocalStorage
- Token se persiste en `localStorage`
- Se valida al cargar la aplicación
- Se limpia al hacer logout

---

## 🎯 Estados de Carga

Todas las rutas protegidas muestran un spinner mientras:
- Se verifica la autenticación
- Se verifica el rol de usuario
- Se cargan datos iniciales

Esto previene "flashes" de contenido no autorizado.

---

## ✅ Testing de Rutas

Para probar cada tipo de ruta:

1. **Ruta pública:** Navega a `/movies` sin estar logueado
2. **PrivateRoute:** Intenta acceder a `/profile` sin login
3. **AdminRoute (sin login):** Intenta acceder a `/admin` sin login
4. **AdminRoute (USER):** Login como USER, intenta `/admin`
5. **AdminRoute (ADMIN):** Login como ADMIN, accede a `/admin`
6. **404:** Navega a `/ruta-inexistente`

---

## 📦 Archivos Relacionados

```
src/
├── App.tsx                          # Configuración de todas las rutas
├── components/
│   └── router/
│       ├── PrivateRoute.tsx        # Protección de rutas autenticadas
│       ├── AdminRoute.tsx          # Protección de rutas admin
│       └── index.ts
├── pages/
│   ├── public/
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── AdminRegisterPage.tsx
│   │   ├── MoviesPage.tsx
│   │   ├── MovieDetailPage.tsx
│   │   ├── PurchasePage.tsx
│   │   ├── PurchaseConfirmationPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── LoadingPage.tsx
│   ├── user/                       # FASE 16
│   └── admin/                      # FASES 17-19
└── utils/
    └── constants.ts                # ROUTES constants
```

---

## 🚀 Próximas Fases

- **FASE 16:** Crear páginas de usuario (Profile, Purchases)
- **FASE 17:** Crear páginas de admin (Movies management)
- **FASE 18:** Crear páginas de admin (Users management)
- **FASE 19:** Crear páginas de admin (Purchases reports)

---

✅ **Sistema de rutas completamente funcional y seguro**
