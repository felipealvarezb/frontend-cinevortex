/* ==========================================
   LOGIN PAGE - CineVortex
   Página de inicio de sesión
   ========================================== */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { useAuth } from '@/hooks';
import { ROUTES } from '@/utils/constants';

/**
 * Página de Login
 */
export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Maneja el submit del formulario
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validación básica
    if (!email || !password) {
      setError('Por favor completa todos los campos');
      return;
    }

    try {
      setLoading(true);
      await login(email, password);
      navigate(ROUTES.HOME);
    } catch (err) {
      setError('Credenciales inválidas. Por favor verifica tu email y contraseña.');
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
            <i className="pi pi-sign-in" style={{ fontSize: '2rem', color: 'var(--cinema-red)' }} />
            <h2 style={{ color: 'var(--cinema-gold)', margin: '1rem 0 0 0' }}>Iniciar Sesión</h2>
          </div>
        }
        style={{ width: '100%', maxWidth: '450px' }}
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Error Message */}
          {error && <Message severity="error" text={error} />}

          {/* Email */}
          <div className="p-field">
            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
              <i className="pi pi-envelope" style={{ marginRight: '0.5rem' }} />
              Email
            </label>
            <InputText
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              style={{ width: '100%' }}
              autoFocus
            />
          </div>

          {/* Password */}
          <div className="p-field">
            <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
              <i className="pi pi-lock" style={{ marginRight: '0.5rem' }} />
              Contraseña
            </label>
            <Password
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              toggleMask
              feedback={false}
              style={{ width: '100%' }}
              inputStyle={{ width: '100%' }}
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            label="Iniciar Sesión"
            icon="pi pi-sign-in"
            loading={loading}
            style={{
              backgroundColor: 'var(--cinema-red)',
              border: 'none',
              padding: '0.75rem',
            }}
          />

          {/* Links */}
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <p style={{ color: '#9ca3af', marginBottom: '0.5rem' }}>
              ¿No tienes cuenta?{' '}
              <Link to={ROUTES.REGISTER} style={{ color: 'var(--cinema-gold)', fontWeight: 'bold' }}>
                Regístrate aquí
              </Link>
            </p>
            <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
              ¿Eres administrador?{' '}
              <Link to={ROUTES.ADMIN_REGISTER} style={{ color: 'var(--cinema-red)', fontWeight: 'bold' }}>
                Registro Admin
              </Link>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default LoginPage;
