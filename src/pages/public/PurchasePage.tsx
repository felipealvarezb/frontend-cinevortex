/* ==========================================
   PURCHASE PAGE - CineVortex
   Página de compra de tickets
   ========================================== */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { Divider } from 'primereact/divider';
import { Message } from 'primereact/message';
import { moviesApi } from '@/api';
import { useAuth, usePurchases } from '@/hooks';
import { PaymentMethod } from '@/types';
import type { MovieResponse } from '@/types';
import { Spinner, ErrorMessage } from '@/components/common';
import { formatCurrency } from '@/utils/format.utils';
import { TICKET_PRICE, PAYMENT_METHODS, CARD_TYPES } from '@/utils/constants';
import toast from 'react-hot-toast';

/**
 * Página de compra de tickets
 */
export const PurchasePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createPurchase } = usePurchases();

  const [movie, setMovie] = useState<MovieResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [purchasing, setPurchasing] = useState(false);

  // Estado del formulario
  const [totalTickets, setTotalTickets] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.CREDIT_CARD);
  const [cardHolderName, setCardHolderName] = useState('');
  const [cardLastFourDigits, setCardLastFourDigits] = useState('');
  const [cardType, setCardType] = useState('');

  /**
   * Carga la película
   */
  useEffect(() => {
    const loadMovie = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await moviesApi.getMovieById(Number(id));
        setMovie(data);
      } catch (err) {
        setError('Error al cargar la película');
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  /**
   * Calcula el total
   */
  const totalAmount = totalTickets * TICKET_PRICE;

  /**
   * Valida el formulario
   */
  const validateForm = (): boolean => {
    if (totalTickets < 1 || totalTickets > 10) {
      toast.error('Debes comprar entre 1 y 10 tickets');
      return false;
    }

    if (!cardHolderName.trim()) {
      toast.error('Ingresa el nombre del titular de la tarjeta');
      return false;
    }

    if (!cardLastFourDigits || cardLastFourDigits.length !== 4) {
      toast.error('Ingresa los últimos 4 dígitos de la tarjeta');
      return false;
    }

    if (!cardType) {
      toast.error('Selecciona el tipo de tarjeta');
      return false;
    }

    return true;
  };

  /**
   * Maneja la compra
   */
  const handlePurchase = async () => {
    if (!validateForm() || !movie) return;

    try {
      setPurchasing(true);
      const purchaseData = {
        movieId: movie.id,
        totalTickets,
        paymentMethod,
        cardHolderName: cardHolderName.trim(),
        cardLastFourDigits,
        cardType,
      };

      const purchase = await createPurchase(purchaseData);

      if (purchase) {
        toast.success('¡Compra realizada exitosamente!');
        navigate(`/purchase-confirmation/${purchase.id}`);
      } else {
        toast.error('Error al procesar la compra');
      }
    } catch (err) {
      console.error('Error en compra:', err);
      toast.error('Error al procesar la compra. Por favor intenta nuevamente.');
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) return <Spinner fullScreen message="Cargando información..." />;
  if (error || !movie) return <ErrorMessage message={error || 'Película no encontrada'} />;

  return (
    <div className="container" style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ color: 'var(--cinema-gold)', textAlign: 'center', marginBottom: '2rem' }}>
        <i className="pi pi-shopping-cart" style={{ marginRight: '0.5rem' }} />
        Comprar Entradas
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Información de la película */}
        <Card title="Película Seleccionada">
          <div style={{ display: 'flex', gap: '1rem' }}>
            <img
              src={movie.imageUrl || 'https://via.placeholder.com/150x200'}
              alt={movie.title}
              style={{ width: '150px', height: '200px', objectFit: 'cover', borderRadius: '4px' }}
            />
            <div>
              <h3 style={{ color: 'var(--cinema-gold)', marginBottom: '0.5rem' }}>{movie.title}</h3>
              <p style={{ color: '#9ca3af', marginBottom: '0.25rem' }}>
                <strong>Género:</strong> {movie.genre}
              </p>
              <p style={{ color: '#9ca3af', marginBottom: '0.25rem' }}>
                <strong>Director:</strong> {movie.director}
              </p>
              <p style={{ color: '#9ca3af' }}>
                <strong>Clasificación:</strong> {movie.rating}
              </p>
            </div>
          </div>
        </Card>

        {/* Resumen de compra */}
        <Card title="Resumen de Compra">
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
              <i className="pi pi-ticket" style={{ marginRight: '0.5rem' }} />
              Cantidad de Entradas
            </label>
            <InputNumber
              value={totalTickets}
              onValueChange={(e) => setTotalTickets(e.value || 1)}
              min={1}
              max={10}
              showButtons
              style={{ width: '100%' }}
            />
            <small style={{ color: '#9ca3af', display: 'block', marginTop: '0.25rem' }}>
              Máximo 10 entradas por compra
            </small>
          </div>

          <Divider />

          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: '#9ca3af' }}>Precio por entrada:</span>
              <span style={{ color: '#e5e7eb', fontWeight: 'bold' }}>{formatCurrency(TICKET_PRICE)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: '#9ca3af' }}>Cantidad:</span>
              <span style={{ color: '#e5e7eb', fontWeight: 'bold' }}>{totalTickets}</span>
            </div>
            <Divider />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--cinema-gold)', fontSize: '1.2rem', fontWeight: 'bold' }}>
                Total:
              </span>
              <span style={{ color: 'var(--cinema-gold)', fontSize: '1.5rem', fontWeight: 'bold' }}>
                {formatCurrency(totalAmount)}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Información de pago */}
      <Card title="Información de Pago" style={{ marginTop: '2rem' }}>
        <Message
          severity="info"
          text="Este es un sistema de demostración. No se procesarán pagos reales."
          style={{ marginBottom: '1.5rem' }}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {/* Método de pago */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
              <i className="pi pi-credit-card" style={{ marginRight: '0.5rem' }} />
              Método de Pago *
            </label>
            <Dropdown
              value={paymentMethod}
              options={PAYMENT_METHODS}
              onChange={(e) => setPaymentMethod(e.value)}
              style={{ width: '100%' }}
            />
          </div>

          {/* Tipo de tarjeta */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
              Tipo de Tarjeta *
            </label>
            <Dropdown
              value={cardType}
              options={CARD_TYPES.map((type) => ({ label: type, value: type }))}
              onChange={(e) => setCardType(e.value)}
              placeholder="Selecciona"
              style={{ width: '100%' }}
            />
          </div>

          {/* Nombre del titular */}
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
              Nombre del Titular *
            </label>
            <InputText
              value={cardHolderName}
              onChange={(e) => setCardHolderName(e.target.value)}
              placeholder="Como aparece en la tarjeta"
              style={{ width: '100%' }}
            />
          </div>

          {/* Últimos 4 dígitos */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cinema-gold)' }}>
              Últimos 4 Dígitos *
            </label>
            <InputText
              value={cardLastFourDigits}
              onChange={(e) => setCardLastFourDigits(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="1234"
              maxLength={4}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        {/* Botones */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <Button
            label="Cancelar"
            icon="pi pi-times"
            onClick={() => navigate(-1)}
            className="p-button-outlined"
            style={{ flex: 1 }}
          />
          <Button
            label="Confirmar Compra"
            icon="pi pi-check"
            onClick={handlePurchase}
            loading={purchasing}
            style={{
              flex: 2,
              backgroundColor: 'var(--cinema-red)',
              border: 'none',
            }}
          />
        </div>
      </Card>
    </div>
  );
};

export default PurchasePage;
