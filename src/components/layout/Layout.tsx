/* ==========================================
   LAYOUT COMPONENT - CineVortex
   Layout principal de la aplicación
   ========================================== */

import React, { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ConfirmDialog } from '@/components/common';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Componente de layout principal
 * Incluye Navbar, contenido principal y Footer
 */
export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Contenido principal */}
      <main
        style={{
          flex: 1,
          width: '100%',
        }}
      >
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Diálogo de confirmación global */}
      <ConfirmDialog />
    </div>
  );
};

export default Layout;
