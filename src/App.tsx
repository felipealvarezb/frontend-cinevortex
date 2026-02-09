/* ==========================================
   APP - CineVortex
   Componente principal con sistema de rutas
   ========================================== */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import { Layout } from '@/components/layout';
import { PrivateRoute, AdminRoute } from '@/components/router';
import { ROUTES } from '@/utils/constants';

// Páginas públicas
import {
  HomePage,
  LoginPage,
  RegisterPage,
  AdminRegisterPage,
  MoviesPage,
  MovieDetailPage,
  PurchasePage,
  PurchaseConfirmationPage,
} from '@/pages/public';

// Páginas de usuario
import { ProfilePage, PurchasesPage } from '@/pages/user';

// Páginas de admin
import { MovieManagementPage, UserManagementPage, PurchaseReportPage } from '@/pages/admin';

function App() {
  return (
    <PrimeReactProvider>
      <BrowserRouter>
        <AuthProvider>
          <Layout>
            <Routes>
              {/* ==================== RUTAS PÚBLICAS ==================== */}
              
              {/* Home */}
              <Route path={ROUTES.HOME} element={<HomePage />} />

              {/* Autenticación */}
              <Route path={ROUTES.LOGIN} element={<LoginPage />} />
              <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
              <Route path={ROUTES.ADMIN_REGISTER} element={<AdminRegisterPage />} />

              {/* Catálogo de películas */}
              <Route path={ROUTES.MOVIES} element={<MoviesPage />} />
              <Route path="/movies/:id" element={<MovieDetailPage />} />

              {/* ==================== RUTAS PROTEGIDAS (USER) ==================== */}
              
              {/* Compra de tickets - Requiere autenticación */}
              <Route
                path="/purchase/:id"
                element={
                  <PrivateRoute>
                    <PurchasePage />
                  </PrivateRoute>
                }
              />

              {/* Confirmación de compra - Requiere autenticación */}
              <Route
                path="/purchase-confirmation/:id"
                element={
                  <PrivateRoute>
                    <PurchaseConfirmationPage />
                  </PrivateRoute>
                }
              />

              {/* Perfil de usuario - Requiere autenticación */}
              <Route
                path={ROUTES.PROFILE}
                element={
                  <PrivateRoute>
                    <ProfilePage />
                  </PrivateRoute>
                }
              />

              {/* Mis compras - Requiere autenticación */}
              <Route
                path={ROUTES.PURCHASES}
                element={
                  <PrivateRoute>
                    <PurchasesPage />
                  </PrivateRoute>
                }
              />

              {/* ==================== RUTAS ADMIN ==================== */}
              
              {/* Dashboard Admin */}
              <Route
                path={ROUTES.ADMIN}
                element={
                  <AdminRoute>
                    <div style={{ padding: '2rem', textAlign: 'center' }}>
                      <h1 style={{ color: 'var(--cinema-gold)' }}>Panel de Administración</h1>
                      <p style={{ color: '#9ca3af' }}>Esta página se implementará en las FASES 17-19</p>
                      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href={ROUTES.ADMIN_MOVIES} style={{ color: 'var(--cinema-red)', textDecoration: 'underline' }}>
                          Gestión de Películas
                        </a>
                        <a href={ROUTES.ADMIN_USERS} style={{ color: 'var(--cinema-red)', textDecoration: 'underline' }}>
                          Gestión de Usuarios
                        </a>
                        <a href={ROUTES.ADMIN_PURCHASES} style={{ color: 'var(--cinema-red)', textDecoration: 'underline' }}>
                          Reportes de Compras
                        </a>
                      </div>
                    </div>
                  </AdminRoute>
                }
              />

              {/* Gestión de películas - Admin */}
              <Route
                path={ROUTES.ADMIN_MOVIES}
                element={
                  <AdminRoute>
                    <MovieManagementPage />
                  </AdminRoute>
                }
              />

              {/* Gestión de usuarios - Admin */}
              <Route
                path={ROUTES.ADMIN_USERS}
                element={
                  <AdminRoute>
                    <UserManagementPage />
                  </AdminRoute>
                }
              />

              {/* Reportes de compras - Admin */}
              <Route
                path={ROUTES.ADMIN_PURCHASES}
                element={
                  <AdminRoute>
                    <PurchaseReportPage />
                  </AdminRoute>
                }
              />

              {/* ==================== RUTA 404 ==================== */}
              
              {/* Página no encontrada */}
              <Route
                path="*"
                element={
                  <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--cinema-red)',
                        marginBottom: '2rem',
                      }}
                    >
                      <i className="pi pi-exclamation-triangle" style={{ fontSize: '3rem', color: 'white' }} />
                    </div>
                    <h1 style={{ color: 'var(--cinema-gold)', fontSize: '3rem', marginBottom: '1rem' }}>
                      404
                    </h1>
                    <p style={{ color: '#9ca3af', fontSize: '1.5rem', marginBottom: '2rem' }}>
                      Página no encontrada
                    </p>
                    <a
                      href={ROUTES.HOME}
                      style={{
                        display: 'inline-block',
                        padding: '1rem 2rem',
                        backgroundColor: 'var(--cinema-red)',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '4px',
                        fontSize: '1.1rem',
                      }}
                    >
                      <i className="pi pi-home" style={{ marginRight: '0.5rem' }} />
                      Volver al Inicio
                    </a>
                  </div>
                }
              />
            </Routes>
          </Layout>
        </AuthProvider>
      </BrowserRouter>
      
      {/* Toaster para notificaciones globales */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1F2937',
            color: '#fff',
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#DC2626',
              secondary: '#fff',
            },
          },
        }}
      />
    </PrimeReactProvider>
  );
}

export default App;
