import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Test simple sin App
function TestApp() {
  return (
    <div style={{ padding: '2rem', color: 'white', backgroundColor: '#111' }}>
      <h1>🎬 Test CineVortex</h1>
      <p>Si ves esto, React está funcionando correctamente.</p>
      <p>Puerto: {window.location.port}</p>
      <p>Host: {window.location.host}</p>
    </div>
  )
}

// Comentar el App normal y usar TestApp
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TestApp />
  </StrictMode>,
)
