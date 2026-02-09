/* ==========================================
   NAVBAR COMPONENT - CineVortex
   Barra de navegación principal
   ========================================== */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menubar } from 'primereact/menubar';
import { Button } from 'primereact/button';
import { Avatar } from 'primereact/avatar';
import { Menu } from 'primereact/menu';
import type { MenuItem } from 'primereact/menuitem';
import { useAuth } from '@/hooks';
import { ROUTES } from '@/utils/constants';

/**
 * Componente de barra de navegación
 */
export const Navbar: React.FC = () => {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();
  const [userMenuVisible, setUserMenuVisible] = useState(false);
  const userMenuRef = React.useRef<Menu>(null);

  /**
   * Maneja el logout
   */
  const handleLogout = () => {
    logout();
    navigate(ROUTES.HOME);
  };

  /**
   * Items del menú principal - Para USUARIOS o NO AUTENTICADOS
   */
  const menuItems: MenuItem[] = [
    {
      label: 'Inicio',
      icon: 'pi pi-home',
      command: () => navigate(ROUTES.HOME),
    },
    {
      label: 'Películas',
      icon: 'pi pi-video',
      command: () => navigate(ROUTES.MOVIES),
    },
  ];

  /**
   * Items del menú principal - Para ADMINISTRADORES
   */
  const adminMenuItems: MenuItem[] = [
    {
      label: 'Inicio',
      icon: 'pi pi-home',
      command: () => navigate(ROUTES.HOME),
    },
    {
      label: 'Gestión de Películas',
      icon: 'pi pi-video',
      command: () => navigate(ROUTES.ADMIN_MOVIES),
    },
    {
      label: 'Gestión de Usuarios',
      icon: 'pi pi-users',
      command: () => navigate(ROUTES.ADMIN_USERS),
    },
    {
      label: 'Reporte de Compras',
      icon: 'pi pi-chart-bar',
      command: () => navigate(ROUTES.ADMIN_PURCHASES),
    },
  ];

  /**
   * Items del menú de usuario autenticado (dropdown del avatar)
   */
  const userDropdownItems: MenuItem[] = [
    {
      label: user ? `${user.firstName} ${user.lastName}` : 'Usuario',
      disabled: true,
      style: { fontWeight: 'bold', color: 'var(--cinema-gold)' },
    },
    { separator: true },
    {
      label: 'Mi Perfil',
      icon: 'pi pi-user',
      command: () => navigate(ROUTES.PROFILE),
    },
    {
      label: 'Mis Compras',
      icon: 'pi pi-shopping-cart',
      command: () => navigate(ROUTES.PURCHASES),
    },
    { separator: true },
    {
      label: 'Cerrar Sesión',
      icon: 'pi pi-sign-out',
      command: handleLogout,
    },
  ];

  /**
   * Items del menú de admin (dropdown del avatar)
   */
  const adminDropdownItems: MenuItem[] = [
    {
      label: user ? `${user.firstName} ${user.lastName}` : 'Administrador',
      disabled: true,
      style: { fontWeight: 'bold', color: 'var(--cinema-gold)' },
    },
    {
      label: 'ADMIN',
      disabled: true,
      style: { fontSize: '0.75rem', color: 'var(--cinema-red)' },
    },
    { separator: true },
    {
      label: 'Mi Perfil',
      icon: 'pi pi-user',
      command: () => navigate(ROUTES.PROFILE),
    },
    { separator: true },
    {
      label: 'Cerrar Sesión',
      icon: 'pi pi-sign-out',
      command: handleLogout,
    },
  ];

  /**
   * Template del extremo derecho (end)
   */
  const endTemplate = () => {
    if (isAuthenticated) {
      const dropdownItems = isAdmin ? adminDropdownItems : userDropdownItems;
      
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Menu model={dropdownItems} popup ref={userMenuRef} />
          <Avatar
            label={user?.firstName?.charAt(0).toUpperCase()}
            shape="circle"
            style={{
              backgroundColor: 'var(--cinema-red)',
              color: 'white',
              cursor: 'pointer',
            }}
            onClick={(e) => userMenuRef.current?.toggle(e)}
          />
          {isAdmin && (
            <span
              style={{
                fontSize: '0.75rem',
                color: 'var(--cinema-gold)',
                fontWeight: 'bold',
              }}
            >
              ADMIN
            </span>
          )}
        </div>
      );
    }

    return (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button
          label="Iniciar Sesión"
          icon="pi pi-sign-in"
          className="p-button-text"
          onClick={() => navigate(ROUTES.LOGIN)}
        />
        <Button
          label="Registrarse"
          icon="pi pi-user-plus"
          onClick={() => navigate(ROUTES.REGISTER)}
          style={{
            backgroundColor: 'var(--cinema-red)',
            border: 'none',
          }}
        />
      </div>
    );
  };

  /**
   * Template del logo/título (start)
   */
  const startTemplate = () => {
    return (
      <Link to={ROUTES.HOME} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <i className="pi pi-video" style={{ fontSize: '1.5rem', color: 'var(--cinema-red)' }} />
        <span
          style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: 'var(--cinema-gold)',
          }}
        >
          CineVortex
        </span>
      </Link>
    );
  };

  return (
    <Menubar
      model={isAdmin ? adminMenuItems : menuItems}
      start={startTemplate()}
      end={endTemplate()}
      style={{
        backgroundColor: 'var(--cinema-dark-light)',
        borderRadius: 0,
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        borderBottom: '2px solid var(--cinema-red)',
      }}
    />
  );
};

export default Navbar;
