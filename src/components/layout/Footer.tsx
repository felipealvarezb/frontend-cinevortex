/* ==========================================
   FOOTER COMPONENT - CineVortex
   Pie de página
   ========================================== */

import React from 'react';
import { Divider } from 'primereact/divider';

/**
 * Componente de pie de página
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: 'var(--cinema-dark-light)',
        padding: '2rem 0',
        marginTop: 'auto',
        borderTop: '2px solid var(--cinema-red)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
          }}
        >
          {/* Columna 1: Sobre CineVortex */}
          <div>
            <h3 style={{ color: 'var(--cinema-gold)', marginBottom: '1rem' }}>
              <i className="pi pi-video" style={{ marginRight: '0.5rem' }} />
              CineVortex
            </h3>
            <p style={{ color: '#9ca3af', lineHeight: 1.6 }}>
              Tu plataforma de confianza para comprar entradas de cine en Colombia.
              Disfruta de las mejores películas de cartelera.
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h4 style={{ color: 'var(--cinema-gold)', marginBottom: '1rem' }}>
              Enlaces Rápidos
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="/" style={{ color: '#9ca3af', textDecoration: 'none' }}>
                  <i className="pi pi-home" style={{ marginRight: '0.5rem' }} />
                  Inicio
                </a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="/movies" style={{ color: '#9ca3af', textDecoration: 'none' }}>
                  <i className="pi pi-video" style={{ marginRight: '0.5rem' }} />
                  Películas
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h4 style={{ color: 'var(--cinema-gold)', marginBottom: '1rem' }}>Contacto</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ color: '#9ca3af', marginBottom: '0.5rem' }}>
                <i className="pi pi-envelope" style={{ marginRight: '0.5rem' }} />
                info@cinevortex.com
              </li>
              <li style={{ color: '#9ca3af', marginBottom: '0.5rem' }}>
                <i className="pi pi-phone" style={{ marginRight: '0.5rem' }} />
                +57 300 123 4567
              </li>
              <li style={{ color: '#9ca3af' }}>
                <i className="pi pi-map-marker" style={{ marginRight: '0.5rem' }} />
                Bogotá, Colombia
              </li>
            </ul>
          </div>
        </div>

        <Divider style={{ borderColor: 'var(--cinema-red)', margin: '2rem 0' }} />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <p style={{ color: '#9ca3af', margin: 0 }}>
            © {currentYear} CineVortex. Todos los derechos reservados.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a
              href="#"
              style={{ color: '#9ca3af', fontSize: '1.2rem' }}
              aria-label="Facebook"
            >
              <i className="pi pi-facebook" />
            </a>
            <a
              href="#"
              style={{ color: '#9ca3af', fontSize: '1.2rem' }}
              aria-label="Twitter"
            >
              <i className="pi pi-twitter" />
            </a>
            <a
              href="#"
              style={{ color: '#9ca3af', fontSize: '1.2rem' }}
              aria-label="Instagram"
            >
              <i className="pi pi-instagram" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
