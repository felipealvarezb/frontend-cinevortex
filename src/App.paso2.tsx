/* ==========================================
   APP - CineVortex  
   Versión de diagnóstico - Paso 2: Con AuthProvider
   ========================================== */

import { BrowserRouter } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';

// TEST PASO 2: Agregar AuthProvider
function App() {
  return (
    <PrimeReactProvider>
      <BrowserRouter>
        <AuthProvider>
          <div style={{ padding: '2rem', backgroundColor: '#111827', minHeight: '100vh', color: 'white' }}>
            <h1 style={{ color: '#FCD34D' }}>🎬 CineVortex - Paso 2</h1>
            <p>✅ BrowserRouter, PrimeReact y AuthProvider funcionan</p>
            <p>Siguiente: Agregar Layout</p>
          </div>
        </AuthProvider>
      </BrowserRouter>
      <Toaster position="top-right" />
    </PrimeReactProvider>
  );
}

export default App;
