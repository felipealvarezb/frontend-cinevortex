/* ==========================================
   PROFILE PAGE - CineVortex
   Página de perfil de usuario
   ========================================== */

import React, { useState } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Divider } from 'primereact/divider';
import { Tag } from 'primereact/tag';
import { useAuth } from '@/hooks';
import { Spinner } from '@/components/common';
import { formatDateTime } from '@/utils/format.utils';
import { UserRole } from '@/types';
import toast from 'react-hot-toast';

/**
 * Página de perfil de usuario
 */
export const ProfilePage: React.FC = () => {
  const { user, loading, refreshUser } = useAuth();
  const [editMode, setEditMode] = useState(false);

  // Estado local para edición (futuro)
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phoneNumber: user?.phoneNumber || '',
  });

  if (loading || !user) {
    return <Spinner fullScreen message="Cargando perfil..." />;
  }

  /**
   * Obtiene el color del tag según el rol
   */
  const getRoleColor = (role: UserRole) => {
    return role === UserRole.ADMIN ? 'danger' : 'info';
  };

  /**
   * Obtiene el label del rol en español
   */
  const getRoleLabel = (role: UserRole) => {
    return role === UserRole.ADMIN ? 'Administrador' : 'Usuario';
  };

  /**
   * Obtiene el color del tag según el estado
   */
  const getStatusColor = (status: string) => {
    return status === 'ACTIVE' ? 'success' : 'danger';
  };

  /**
   * Obtiene el label del estado en español
   */
  const getStatusLabel = (status: string) => {
    return status === 'ACTIVE' ? 'Activo' : 'Inactivo';
  };

  /**
   * Maneja la actualización del perfil (futuro)
   */
  const handleUpdate = async () => {
    try {
      // TODO: Implementar actualización de perfil cuando el backend lo soporte
      toast.success('Esta funcionalidad estará disponible próximamente');
      setEditMode(false);
    } catch (error) {
      toast.error('Error al actualizar el perfil');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            backgroundColor: 'var(--cinema-red)',
            marginBottom: '1rem',
          }}
        >
          <i className="pi pi-user" style={{ fontSize: '3rem', color: 'white' }} />
        </div>
        <h1 style={{ color: 'var(--cinema-gold)', marginBottom: '0.5rem' }}>
          Mi Perfil
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
          {user.firstName} {user.lastName}
        </p>
      </div>

      {/* Información Personal */}
      <Card title="Información Personal" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {/* Nombre */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)', fontSize: '0.9rem' }}>
              <i className="pi pi-user" style={{ marginRight: '0.5rem' }} />
              Nombre Completo
            </label>
            {editMode ? (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <InputText
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  placeholder="Nombre"
                  style={{ flex: 1 }}
                />
                <InputText
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Apellido"
                  style={{ flex: 1 }}
                />
              </div>
            ) : (
              <p style={{ color: '#e5e7eb', fontSize: '1.1rem', fontWeight: 'bold' }}>
                {user.firstName} {user.lastName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)', fontSize: '0.9rem' }}>
              <i className="pi pi-envelope" style={{ marginRight: '0.5rem' }} />
              Correo Electrónico
            </label>
            <p style={{ color: '#e5e7eb', fontSize: '1.1rem', fontWeight: 'bold' }}>
              {user.email}
            </p>
            <small style={{ color: '#9ca3af' }}>El email no se puede cambiar</small>
          </div>

          {/* Teléfono */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)', fontSize: '0.9rem' }}>
              <i className="pi pi-phone" style={{ marginRight: '0.5rem' }} />
              Teléfono
            </label>
            {editMode ? (
              <InputText
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                placeholder="Teléfono"
                style={{ width: '100%' }}
              />
            ) : (
              <p style={{ color: '#e5e7eb', fontSize: '1.1rem', fontWeight: 'bold' }}>
                {user.phoneNumber}
              </p>
            )}
          </div>

          {/* Documento */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)', fontSize: '0.9rem' }}>
              <i className="pi pi-id-card" style={{ marginRight: '0.5rem' }} />
              Documento
            </label>
            <p style={{ color: '#e5e7eb', fontSize: '1.1rem', fontWeight: 'bold' }}>
              {user.documentType} - {user.documentNumber}
            </p>
            <small style={{ color: '#9ca3af' }}>El documento no se puede cambiar</small>
          </div>
        </div>

        <Divider />

        {/* Botones de acción */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          {editMode ? (
            <>
              <Button
                label="Cancelar"
                icon="pi pi-times"
                onClick={() => {
                  setEditMode(false);
                  setFormData({
                    firstName: user.firstName,
                    lastName: user.lastName,
                    phoneNumber: user.phoneNumber,
                  });
                }}
                className="p-button-outlined"
              />
              <Button
                label="Guardar Cambios"
                icon="pi pi-check"
                onClick={handleUpdate}
                style={{
                  backgroundColor: 'var(--cinema-red)',
                  border: 'none',
                }}
              />
            </>
          ) : (
            <Button
              label="Editar Perfil"
              icon="pi pi-pencil"
              onClick={() => setEditMode(true)}
              style={{
                backgroundColor: 'var(--cinema-red)',
                border: 'none',
              }}
            />
          )}
        </div>
      </Card>

      {/* Información de la Cuenta */}
      <Card title="Información de la Cuenta">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {/* Rol */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)', fontSize: '0.9rem' }}>
              <i className="pi pi-shield" style={{ marginRight: '0.5rem' }} />
              Rol
            </label>
            <Tag
              value={getRoleLabel(user.role)}
              severity={getRoleColor(user.role)}
              style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}
            />
          </div>

          {/* Estado */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)', fontSize: '0.9rem' }}>
              <i className="pi pi-info-circle" style={{ marginRight: '0.5rem' }} />
              Estado
            </label>
            <Tag
              value={getStatusLabel(user.status)}
              severity={getStatusColor(user.status)}
              style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}
            />
          </div>

          {/* Fecha de registro */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)', fontSize: '0.9rem' }}>
              <i className="pi pi-calendar" style={{ marginRight: '0.5rem' }} />
              Miembro desde
            </label>
            <p style={{ color: '#e5e7eb', fontSize: '1.1rem' }}>
              {formatDateTime(user.createdAt)}
            </p>
          </div>

          {/* ID de usuario */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)', fontSize: '0.9rem' }}>
              <i className="pi pi-hashtag" style={{ marginRight: '0.5rem' }} />
              ID de Usuario
            </label>
            <p style={{ color: '#e5e7eb', fontSize: '1.1rem', fontFamily: 'monospace' }}>
              {user.id}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;
