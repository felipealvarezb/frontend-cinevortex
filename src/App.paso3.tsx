/* ==========================================
   APP - CineVortex
   Versión de diagnóstico - Paso 3: Con Layout
   ========================================== */

import { BrowserRouter } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import { Layout } from '@/components/layout';

// TEST PASO 3: Agregar Layout (Navbar + Footer)
function App() {
  return (
    <PrimeReactProvider>
      <BrowserRouter>
        <AuthProvider>
          <Layout>
            <div style={{ padding: '2rem', minHeight: '50vh' }}>
              <h1 style={{ color: 'var(--cinema-gold)', textAlign: 'center' }}>
                🎬 CineVortex - Paso 3
              </h1>
              <p style={{ textAlign: 'center', color: '#9ca3af' }}>
                ✅ Layout (Navbar + Footer) funcionan
              </p>
              <p style={{ textAlign: 'center', color: '#9ca3af' }}>
                Siguiente: Agregar Rutas
              </p>
            </div>
          </Layout>
        </AuthProvider>
      </BrowserRouter>
      <Toaster position="top-right" />
    </PrimeReactProvider>
  );
}

export default App;
