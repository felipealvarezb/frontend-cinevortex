/* ==========================================
   APP TEST - Versión Mínima para Diagnóstico
   ========================================== */

function App() {
  return (
    <div style={{ 
      padding: '2rem', 
      backgroundColor: '#111827', 
      minHeight: '100vh',
      color: 'white'
    }}>
      <h1 style={{ color: '#FCD34D' }}>🎬 CineVortex - Test Mode</h1>
      
      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#1F2937', borderRadius: '8px' }}>
        <h2>✅ React está funcionando</h2>
        <p>Si ves este mensaje, significa que:</p>
        <ul>
          <li>✅ Vite está compilando correctamente</li>
          <li>✅ React se está renderizando</li>
          <li>✅ El JavaScript se está ejecutando</li>
        </ul>
      </div>

      <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#1F2937', borderRadius: '8px' }}>
        <h3>🔍 Información del Sistema</h3>
        <p><strong>URL:</strong> {window.location.href}</p>
        <p><strong>Puerto:</strong> {window.location.port}</p>
        <p><strong>Protocolo:</strong> {window.location.protocol}</p>
      </div>

      <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#DC2626', borderRadius: '8px' }}>
        <h3>⚠️ Siguiente Paso</h3>
        <p>Si ves este mensaje, el problema está en algún componente o en la configuración de rutas.</p>
        <p>Vuelve a cambiar main.tsx a usar el App.tsx normal.</p>
      </div>
    </div>
  );
}

export default App;
