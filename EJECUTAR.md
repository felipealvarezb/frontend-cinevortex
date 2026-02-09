# 🚀 Guía Rápida de Ejecución - CineVortex Frontend

## 📋 Pre-requisitos

Antes de ejecutar el frontend, asegúrate de tener:

1. ✅ **Node.js** versión 20.19+ o 22.12+ 
   - ⚠️ Actualmente tienes: Node.js 18.19.1
   - **IMPORTANTE:** Vite requiere Node.js 20+
   - Descarga desde: https://nodejs.org/

2. ✅ **Backend corriendo:**
   - MS-USERS en puerto **8082**
   - MS-CORE en puerto **8085**

3. ✅ **Dependencias instaladas:**
   ```bash
   npm install
   ```

---

## 🔧 Paso 1: Crear Archivo .env.development

**IMPORTANTE:** Debes crear manualmente el archivo `.env.development` en la raíz del proyecto con el siguiente contenido:

```env
# Microservicio de Usuarios
VITE_API_USERS_URL=http://localhost:8082/api

# Microservicio Core
VITE_API_CORE_URL=http://localhost:8085/api

# Código para registro de admins
VITE_ADMIN_REGISTER_CODE=CINEVORTEX2026

# Precio de ticket en COP
VITE_TICKET_PRICE=15000
```

### Cómo crear el archivo:

**Opción 1: Desde VS Code / Cursor**
1. Click derecho en la carpeta `frontend`
2. "New File"
3. Nombre: `.env.development`
4. Pega el contenido de arriba
5. Guarda

**Opción 2: Desde Terminal**
```bash
cd /Users/felipealvarezbenitez/Documents/vortexbird/frontend

# Crear el archivo
touch .env.development

# Abrir con editor
nano .env.development
# O
code .env.development
```

---

## 🚀 Paso 2: Iniciar el Servidor de Desarrollo

Una vez que tengas Node.js 20+ y el archivo `.env.development`:

```bash
cd /Users/felipealvarezbenitez/Documents/vortexbird/frontend

npm run dev
```

Deberías ver algo como:

```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## 🌐 Paso 3: Abrir en el Navegador

Abre tu navegador en:

**http://localhost:5173/**

---

## 📱 Navegación Principal

### 1️⃣ **Página de Inicio (Home)**
- URL: `http://localhost:5173/`
- Verás: Hero section con botón "Explorar Películas"

### 2️⃣ **Catálogo de Películas**
- URL: `http://localhost:5173/movies`
- Verás: 
  - ✅ Filtros (Búsqueda, Estado, Género)
  - ✅ Tarjetas de películas con imagen, título, género
  - ✅ Botón "Ver Detalles" en cada película

### 3️⃣ **Detalle de Película**
- URL: `http://localhost:5173/movies/:id`
- Verás:
  - ✅ Información completa de la película
  - ✅ Botón "Comprar Entradas"

---

## 🔍 Para Ver las Películas Listadas

### Opción A: Desde el Home
1. Abre `http://localhost:5173/`
2. Click en **"Explorar Películas"**
3. Se abrirá el catálogo completo

### Opción B: Directamente al Catálogo
1. Abre `http://localhost:5173/movies`
2. Verás todas las películas que tengas en tu backend

---

## 🎬 Datos Necesarios en el Backend

Para ver películas en el frontend, asegúrate de tener películas creadas en tu backend:

**Endpoint para verificar:**
```bash
# Listar películas
curl http://localhost:8085/api/movies

# Ver una película específica
curl http://localhost:8085/api/movies/1
```

Si no tienes películas, puedes crear una:
```bash
curl -X POST http://localhost:8085/api/movies \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_ADMIN" \
  -d '{
    "title": "Avatar: The Way of Water",
    "genre": "Sci-Fi",
    "director": "James Cameron",
    "releaseDate": "2024-12-16",
    "duration": 192,
    "rating": "PG-13",
    "synopsis": "Jake Sully lives with his newfound family...",
    "status": "ACTIVE",
    "imageUrl": "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg"
  }'
```

---

## 🔐 Funcionalidades sin Autenticación

Puedes hacer lo siguiente **SIN necesidad de login:**

✅ Ver página de inicio
✅ Ver catálogo de películas
✅ Ver detalle de película
✅ Filtrar películas
✅ Navegar por el sitio

---

## 🔒 Funcionalidades que Requieren Login

Para probar estas funcionalidades, primero debes **registrarte/iniciar sesión:**

1. **Registrarse:**
   - Click en "Registrarse" en el navbar
   - O navega a: `http://localhost:5173/register`
   - Completa el formulario
   - Email, contraseña, nombre, apellido, teléfono, documento

2. **Iniciar Sesión:**
   - Click en "Iniciar Sesión" en el navbar
   - O navega a: `http://localhost:5173/login`
   - Ingresa email y contraseña

3. **Funcionalidades Autenticadas:**
   - ✅ Comprar entradas
   - ✅ Ver confirmación con QR
   - ✅ Ver perfil
   - ✅ Ver historial de compras

---

## 👑 Registro de Administrador

Para crear un usuario administrador:

1. Navega a: `http://localhost:5173/admin/register`
2. Completa el formulario
3. **Código de administrador:** `CINEVORTEX2026`
4. Después podrás acceder al panel admin en: `http://localhost:5173/admin`

---

## 🐛 Solución de Problemas

### Error: Node.js version incompatible
```
You are using Node.js 18.19.1. Vite requires Node.js version 20.19+ or 22.12+
```

**Solución:** Actualiza Node.js
```bash
# Con nvm (recomendado)
nvm install 20
nvm use 20

# O descarga desde https://nodejs.org/
```

---

### Error: EPERM operation not permitted
```
Error: EPERM: operation not permitted, open '.env.development'
```

**Solución:** Crea el archivo manualmente desde tu editor de código

---

### Error: Cannot read properties of undefined (reading 'map')
**Causa:** No hay películas en el backend

**Solución:** 
1. Verifica que el backend esté corriendo
2. Crea algunas películas en el backend
3. Recarga la página del frontend

---

### Error: Network Error / Failed to fetch
**Causa:** Backend no está corriendo o las URLs no coinciden

**Solución:**
1. Verifica que los backends estén corriendo:
   ```bash
   # Verificar MS-USERS
   curl http://localhost:8082/api/health
   
   # Verificar MS-CORE
   curl http://localhost:8085/api/health
   ```

2. Verifica las URLs en `.env.development`

---

## 📊 Verificar que Todo Funciona

### Test Rápido:
```bash
# 1. Backend corriendo
curl http://localhost:8082/api/health
curl http://localhost:8085/api/health

# 2. Frontend corriendo
# Deberías ver el servidor en http://localhost:5173/

# 3. Navega a películas
# http://localhost:5173/movies
```

---

## 🎯 Resumen de URLs Principales

| Página | URL | Requiere Auth |
|--------|-----|---------------|
| Home | `http://localhost:5173/` | ❌ |
| Películas | `http://localhost:5173/movies` | ❌ |
| Detalle Película | `http://localhost:5173/movies/1` | ❌ |
| Login | `http://localhost:5173/login` | ❌ |
| Registro | `http://localhost:5173/register` | ❌ |
| Admin Register | `http://localhost:5173/admin/register` | ❌ |
| Comprar Entradas | `http://localhost:5173/purchase/1` | ✅ |
| Mi Perfil | `http://localhost:5173/profile` | ✅ |
| Mis Compras | `http://localhost:5173/purchases` | ✅ |
| Panel Admin | `http://localhost:5173/admin` | ✅ (Admin) |

---

## ✅ Checklist de Ejecución

- [ ] Node.js 20+ instalado
- [ ] Backend MS-USERS corriendo en 8082
- [ ] Backend MS-CORE corriendo en 8085
- [ ] Archivo `.env.development` creado
- [ ] Dependencias instaladas (`npm install`)
- [ ] Servidor dev iniciado (`npm run dev`)
- [ ] Navegador abierto en `http://localhost:5173/`
- [ ] Al menos 1 película creada en el backend

---

¡Listo! Si sigues estos pasos deberías poder ver el frontend funcionando y las películas listadas. 🎉
