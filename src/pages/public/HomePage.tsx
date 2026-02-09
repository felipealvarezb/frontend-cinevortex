/* ==========================================
   HOME PAGE - CineVortex
   Página de inicio
   ========================================== */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { useAuth } from '@/hooks';
import { ROUTES } from '@/utils/constants';

/**
 * Página de inicio
 */
export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <div
        style={{
          background: 'linear-gradient(135deg, var(--cinema-dark) 0%, var(--cinema-red-dark) 100%)',
          padding: '4rem 2rem',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <h1
            style={{
              color: 'var(--cinema-gold)',
              fontSize: '3.5rem',
              marginBottom: '1rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            }}
          >
            🎬 Bienvenido a CineVortex
          </h1>
          <p style={{ color: '#e5e7eb', fontSize: '1.5rem', marginBottom: '2rem' }}>
            Tu boleto al mundo del cine
          </p>
          <Button
            label="Explorar Películas"
            icon="pi pi-video"
            onClick={() => navigate(ROUTES.MOVIES)}
            style={{
              backgroundColor: 'var(--cinema-red)',
              border: 'none',
              padding: '1rem 2rem',
              fontSize: '1.2rem',
            }}
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="container" style={{ padding: '4rem 2rem' }}>
        <h2 style={{ color: 'var(--cinema-gold)', textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>
          ¿Por qué CineVortex?
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <i className="pi pi-ticket" style={{ fontSize: '3rem', color: 'var(--cinema-red)', marginBottom: '1rem' }} />
              <h3 style={{ color: 'var(--cinema-gold)', marginBottom: '0.5rem' }}>
                Compra Fácil
              </h3>
              <p style={{ color: '#9ca3af' }}>
                Adquiere tus entradas en minutos desde la comodidad de tu hogar
              </p>
            </div>
          </Card>

          <Card>
            <div style={{ textAlign: 'center' }}>
              <i className="pi pi-qrcode" style={{ fontSize: '3rem', color: 'var(--cinema-red)', marginBottom: '1rem' }} />
              <h3 style={{ color: 'var(--cinema-gold)', marginBottom: '0.5rem' }}>
                Tickets Digitales
              </h3>
              <p style={{ color: '#9ca3af' }}>
                Recibe tus entradas con código QR instantáneamente
              </p>
            </div>
          </Card>

          <Card>
            <div style={{ textAlign: 'center' }}>
              <i className="pi pi-video" style={{ fontSize: '3rem', color: 'var(--cinema-red)', marginBottom: '1rem' }} />
              <h3 style={{ color: 'var(--cinema-gold)', marginBottom: '0.5rem' }}>
                Amplio Catálogo
              </h3>
              <p style={{ color: '#9ca3af' }}>
                Todas las películas en cartelera en un solo lugar
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      {!isAuthenticated && (
        <div
          style={{
            backgroundColor: 'var(--cinema-dark-light)',
            padding: '4rem 2rem',
            textAlign: 'center',
          }}
        >
          <div className="container">
            <h2 style={{ color: 'var(--cinema-gold)', marginBottom: '1rem', fontSize: '2rem' }}>
              ¿Listo para empezar?
            </h2>
            <p style={{ color: '#9ca3af', marginBottom: '2rem', fontSize: '1.1rem' }}>
              Crea tu cuenta y comienza a disfrutar del mejor cine
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                label="Registrarse"
                icon="pi pi-user-plus"
                onClick={() => navigate(ROUTES.REGISTER)}
                style={{
                  backgroundColor: 'var(--cinema-red)',
                  border: 'none',
                  padding: '0.75rem 2rem',
                  fontSize: '1.1rem',
                }}
              />
              <Button
                label="Iniciar Sesión"
                icon="pi pi-sign-in"
                onClick={() => navigate(ROUTES.LOGIN)}
                className="p-button-outlined"
                style={{
                  padding: '0.75rem 2rem',
                  fontSize: '1.1rem',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
