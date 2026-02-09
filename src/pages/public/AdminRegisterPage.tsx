/* ==========================================
   ADMIN REGISTER PAGE - CineVortex
   Página de registro de administradores
   ========================================== */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { Message } from 'primereact/message';
import { useAuth } from '@/hooks';
import { UserRole } from '@/types';
import type { RegisterRequest } from '@/types';
import { ROUTES, ADMIN_REGISTER_CODE } from '@/utils/constants';

/**
 * Página de Registro de Administradores
 */
export const AdminRegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    documentType: '',
    documentNumber: '',
    accessCode: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const documentTypes = [
    { label: 'Cédula de Ciudadanía', value: 'CC' },
    { label: 'Cédula de Extranjería', value: 'CE' },
    { label: 'Tarjeta de Identidad', value: 'TI' },
    { label: 'Pasaporte', value: 'PP' },
  ];

  /**
   * Maneja cambios en los inputs
   */
  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError(null);
  };

  /**
   * Valida el formulario
   */
  const validateForm = (): boolean => {
    if (!formData.email || !formData.password || !formData.firstName || !formData.lastName || !formData.documentType || !formData.documentNumber || !formData.accessCode) {
      setError('Por favor completa todos los campos obligatorios');
      return false;
    }

    if (formData.accessCode !== ADMIN_REGISTER_CODE) {
      setError('Código de acceso inválido');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return false;
    }

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return false;
    }

    return true;
  };

  /**
   * Maneja el submit del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) return;

    try {
      setLoading(true);
      const registerData: RegisterRequest = {
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phoneNumber || undefined,
        documentType: formData.documentType,
        documentNumber: formData.documentNumber,
        role: UserRole.ADMIN,
      };

      await register(registerData);
      navigate(ROUTES.LOGIN);
    } catch (err) {
      setError('Error al registrar administrador. El email puede estar ya registrado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 'calc(100vh - 200px)',
        padding: '2rem',
      }}
    >
      <Card
        title={
          <div style={{ textAlign: 'center' }}>
            <i className="pi pi-shield" style={{ fontSize: '2rem', color: 'var(--cinema-red)' }} />
            <h2 style={{ color: 'var(--cinema-gold)', margin: '1rem 0 0 0' }}>Registro de Administrador</h2>
          </div>
        }
        style={{ width: '100%', maxWidth: '600px' }}
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Error Message */}
          {error && <Message severity="error" text={error} />}

          {/* Código de Acceso */}
          <div className="p-field">
            <label htmlFor="accessCode" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-red)' }}>
              <i className="pi pi-key" style={{ marginRight: '0.5rem' }} />
              Código de Acceso Admin *
            </label>
            <Password
              id="accessCode"
              value={formData.accessCode}
              onChange={(e) => handleChange('accessCode', e.target.value)}
              placeholder="Código secreto"
              feedback={false}
              style={{ width: '100%' }}
              inputStyle={{ width: '100%' }}
            />
            <small style={{ color: '#9ca3af', marginTop: '0.25rem', display: 'block' }}>
              Necesitas un código de acceso para registrarte como administrador
            </small>
          </div>

          {/* Email */}
          <div className="p-field">
            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
              <i className="pi pi-envelope" style={{ marginRight: '0.5rem' }} />
              Email *
            </label>
            <InputText
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="admin@email.com"
              style={{ width: '100%' }}
            />
          </div>

          {/* Nombre y Apellido */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="p-field">
              <label htmlFor="firstName" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
                Nombre *
              </label>
              <InputText
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                style={{ width: '100%' }}
              />
            </div>

            <div className="p-field">
              <label htmlFor="lastName" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
                Apellido *
              </label>
              <InputText
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          {/* Tipo y Número de Documento */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="p-field">
              <label htmlFor="documentType" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
                Tipo de Documento *
              </label>
              <Dropdown
                id="documentType"
                value={formData.documentType}
                options={documentTypes}
                onChange={(e) => handleChange('documentType', e.value)}
                placeholder="Selecciona"
                style={{ width: '100%' }}
              />
            </div>

            <div className="p-field">
              <label htmlFor="documentNumber" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
                Número *
              </label>
              <InputText
                id="documentNumber"
                value={formData.documentNumber}
                onChange={(e) => handleChange('documentNumber', e.target.value)}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          {/* Teléfono */}
          <div className="p-field">
            <label htmlFor="phoneNumber" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
              Teléfono (Opcional)
            </label>
            <InputText
              id="phoneNumber"
              value={formData.phoneNumber}
              onChange={(e) => handleChange('phoneNumber', e.target.value)}
              style={{ width: '100%' }}
            />
          </div>

          {/* Contraseñas */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="p-field">
              <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
                Contraseña *
              </label>
              <Password
                id="password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                toggleMask
                style={{ width: '100%' }}
                inputStyle={{ width: '100%' }}
              />
            </div>

            <div className="p-field">
              <label htmlFor="confirmPassword" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
                Confirmar *
              </label>
              <Password
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                toggleMask
                feedback={false}
                style={{ width: '100%' }}
                inputStyle={{ width: '100%' }}
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            label="Crear Cuenta Admin"
            icon="pi pi-shield"
            loading={loading}
            style={{
              backgroundColor: 'var(--cinema-red)',
              border: 'none',
              padding: '0.75rem',
            }}
          />

          {/* Links */}
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <p style={{ color: '#9ca3af' }}>
              <Link to={ROUTES.LOGIN} style={{ color: 'var(--cinema-gold)', fontWeight: 'bold' }}>
                Volver a Login
              </Link>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AdminRegisterPage;
