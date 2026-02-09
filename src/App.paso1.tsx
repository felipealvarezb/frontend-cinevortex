/* ==========================================
   APP - CineVortex
   Versión de diagnóstico simplificada
   ========================================== */

import { BrowserRouter } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import { Toaster } from 'react-hot-toast';

// TEST PASO 1: Solo estructura básica
function App() {
  return (
    <PrimeReactProvider>
      <BrowserRouter>
        <div style={{ padding: '2rem', backgroundColor: '#111827', minHeight: '100vh', color: 'white' }}>
          <h1 style={{ color: '#FCD34D' }}>🎬 CineVortex - Paso 1</h1>
          <p>✅ BrowserRouter y PrimeReact funcionan</p>
          <p>Siguiente: Agregar AuthProvider</p>
        </div>
      </BrowserRouter>
      <Toaster position="top-right" />
    </PrimeReactProvider>
  );
}

export default App;
