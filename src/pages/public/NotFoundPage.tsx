/* ==========================================
   NOT FOUND PAGE - CineVortex
   Página 404 - No encontrada
   ========================================== */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { ROUTES } from '@/utils/constants';

/**
 * Página 404 - No encontrada
 */
export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '600px', margin: '0 auto' }}>
      <Card>
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              backgroundColor: 'var(--cinema-red)',
              marginBottom: '2rem',
            }}
          >
            <i className="pi pi-exclamation-triangle" style={{ fontSize: '4rem', color: 'white' }} />
          </div>

          <h1 style={{ color: 'var(--cinema-gold)', fontSize: '4rem', marginBottom: '1rem' }}>
            404
          </h1>

          <h2 style={{ color: '#e5e7eb', marginBottom: '1rem' }}>
            Página no encontrada
          </h2>

          <p style={{ color: '#9ca3af', fontSize: '1.1rem', marginBottom: '3rem', lineHeight: 1.6 }}>
            Lo sentimos, la página que estás buscando no existe o ha sido movida.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              label="Volver al Inicio"
              icon="pi pi-home"
              onClick={() => navigate(ROUTES.HOME)}
              style={{
                backgroundColor: 'var(--cinema-red)',
                border: 'none',
              }}
            />
            <Button
              label="Ver Películas"
              icon="pi pi-video"
              onClick={() => navigate(ROUTES.MOVIES)}
              className="p-button-outlined"
            />
            <Button
              label="Volver Atrás"
              icon="pi pi-arrow-left"
              onClick={() => navigate(-1)}
              className="p-button-text"
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default NotFoundPage;
