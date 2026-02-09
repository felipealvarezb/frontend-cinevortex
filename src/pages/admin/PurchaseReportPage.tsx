/* ==========================================
   PURCHASE REPORT PAGE - CineVortex
   Página de reporte de compras (ADMIN)
   ========================================== */

import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Tag } from 'primereact/tag';
import { Card } from 'primereact/card';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import { Dropdown } from 'primereact/dropdown';
import type { PurchaseResponse, TicketResponse } from '@/types/purchase.types';
import { PurchaseStatus } from '@/types/purchase.types';
import type { MovieResponse } from '@/types/movie.types';
import type { UserResponse } from '@/types/user.types';
import { getMovies } from '@/api/movies.api';
import { getPurchasesByMovie, getTicketsByPurchase } from '@/api/purchases.api';
import { getUserById } from '@/api/users.api';
import { formatDate, formatCurrency, formatPaymentMethod } from '@/utils/format.utils';
import { Spinner } from '@/components/common';

/**
 * Interface para compra enriquecida con datos de película y usuario
 */
interface EnrichedPurchase extends PurchaseResponse {
  movieTitle?: string;
  movieImageUrl?: string;
  userEmail?: string;
  userName?: string;
}

/**
 * Interface para estadísticas de compras
 */
interface PurchaseStats {
  totalPurchases: number;
  totalTickets: number;
  totalRevenue: number;
  confirmedPurchases: number;
  pendingPurchases: number;
  cancelledPurchases: number;
}

/**
 * Página de reporte de compras para administradores
 */
export const PurchaseReportPage: React.FC = () => {
  const [purchases, setPurchases] = useState<EnrichedPurchase[]>([]);
  const [movies, setMovies] = useState<MovieResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedPurchase, setSelectedPurchase] = useState<EnrichedPurchase | null>(null);
  const [tickets, setTickets] = useState<TicketResponse[]>([]);
  const [detailDialogVisible, setDetailDialogVisible] = useState<boolean>(false);
  const [globalFilter, setGlobalFilter] = useState<string>('');
  const [selectedMovieFilter, setSelectedMovieFilter] = useState<number | null>(null);
  const [stats, setStats] = useState<PurchaseStats>({
    totalPurchases: 0,
    totalTickets: 0,
    totalRevenue: 0,
    confirmedPurchases: 0,
    pendingPurchases: 0,
    cancelledPurchases: 0,
  });
  const toast = useRef<Toast>(null);

  /**
   * Carga las películas y compras al montar el componente
   */
  useEffect(() => {
    loadData();
  }, []);

  /**
   * Recalcula las estadísticas cuando cambian las compras
   */
  useEffect(() => {
    calculateStats();
  }, [purchases]);

  /**
   * Carga todas las películas y sus compras
   */
  const loadData = async () => {
    try {
      setLoading(true);
      // Obtener todas las películas
      const moviesData = await getMovies();
      setMovies(moviesData);

      // Obtener compras de todas las películas
      const allPurchases: EnrichedPurchase[] = [];
      
      for (const movie of moviesData) {
        try {
          const moviePurchases = await getPurchasesByMovie(movie.id);
          
          // Enriquecer las compras con información de la película
          for (const purchase of moviePurchases) {
            const enrichedPurchase: EnrichedPurchase = {
              ...purchase,
              movieTitle: movie.title,
              movieImageUrl: movie.imageUrl,
            };

            // Intentar obtener información del usuario
            try {
              const user = await getUserById(purchase.userId);
              enrichedPurchase.userEmail = user.email;
              enrichedPurchase.userName = `${user.firstName} ${user.lastName}`;
            } catch (error) {
              console.error(`Error obteniendo usuario ${purchase.userId}:`, error);
            }

            allPurchases.push(enrichedPurchase);
          }
        } catch (error) {
          console.error(`Error obteniendo compras de película ${movie.id}:`, error);
        }
      }

      // Ordenar por fecha de compra (más reciente primero)
      allPurchases.sort((a, b) => 
        new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime()
      );

      setPurchases(allPurchases);
    } catch (error) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudieron cargar las compras',
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * Calcula las estadísticas de las compras
   */
  const calculateStats = () => {
    const newStats: PurchaseStats = {
      totalPurchases: purchases.length,
      totalTickets: purchases.reduce((sum, p) => sum + p.totalTickets, 0),
      totalRevenue: purchases.reduce((sum, p) => sum + p.totalAmount, 0),
      confirmedPurchases: purchases.filter(p => p.status === PurchaseStatus.CONFIRMED).length,
      pendingPurchases: purchases.filter(p => p.status === PurchaseStatus.PENDING).length,
      cancelledPurchases: purchases.filter(p => p.status === PurchaseStatus.CANCELLED).length,
    };
    setStats(newStats);
  };

  /**
   * Abre el diálogo de detalles de la compra y carga los tickets
   */
  const openDetailDialog = async (purchase: EnrichedPurchase) => {
    setSelectedPurchase(purchase);
    setDetailDialogVisible(true);
    
    // Cargar tickets de la compra
    try {
      const purchaseTickets = await getTicketsByPurchase(purchase.id);
      setTickets(purchaseTickets);
    } catch (error) {
      console.error('Error cargando tickets:', error);
      setTickets([]);
    }
  };

  /**
   * Filtra las compras por película seleccionada
   */
  const filteredPurchases = selectedMovieFilter
    ? purchases.filter(p => p.movieId === selectedMovieFilter)
    : purchases;

  /**
   * Template para la columna de película
   */
  const movieBodyTemplate = (rowData: EnrichedPurchase) => {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <img
          src={rowData.movieImageUrl || 'https://via.placeholder.com/50x75?text=Sin+Imagen'}
          alt={rowData.movieTitle || 'Película'}
          style={{ width: '40px', height: '60px', objectFit: 'cover', borderRadius: '4px' }}
        />
        <span>{rowData.movieTitle || `Película ID: ${rowData.movieId}`}</span>
      </div>
    );
  };

  /**
   * Template para la columna de usuario
   */
  const userBodyTemplate = (rowData: EnrichedPurchase) => {
    return (
      <div>
        <div className="font-semibold">{rowData.userName || 'Usuario desconocido'}</div>
        <div className="text-sm text-gray-400">{rowData.userEmail || `ID: ${rowData.userId}`}</div>
      </div>
    );
  };

  /**
   * Template para la columna de estado
   */
  const statusBodyTemplate = (rowData: EnrichedPurchase) => {
    const statusConfig = {
      [PurchaseStatus.CONFIRMED]: { severity: 'success' as const, label: 'Confirmada' },
      [PurchaseStatus.PENDING]: { severity: 'warning' as const, label: 'Pendiente' },
      [PurchaseStatus.CANCELLED]: { severity: 'danger' as const, label: 'Cancelada' },
    };

    const config = statusConfig[rowData.status];
    return <Tag value={config.label} severity={config.severity} />;
  };

  /**
   * Template para la columna de fecha
   */
  const dateBodyTemplate = (rowData: EnrichedPurchase) => {
    return formatDate(rowData.purchaseDate);
  };

  /**
   * Template para la columna de monto
   */
  const amountBodyTemplate = (rowData: EnrichedPurchase) => {
    return formatCurrency(rowData.totalAmount);
  };

  /**
   * Template para la columna de acciones
   */
  const actionBodyTemplate = (rowData: EnrichedPurchase) => {
    return (
      <Button
        icon="pi pi-eye"
        className="p-button-rounded p-button-info p-button-sm"
        onClick={() => openDetailDialog(rowData)}
        tooltip="Ver detalles"
        tooltipOptions={{ position: 'top' }}
      />
    );
  };

  /**
   * Template del toolbar izquierdo
   */
  const leftToolbarTemplate = () => {
    return (
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Dropdown
          value={selectedMovieFilter}
          options={[
            { label: 'Todas las películas', value: null },
            ...movies.map(m => ({ label: m.title, value: m.id }))
          ]}
          onChange={(e) => setSelectedMovieFilter(e.value)}
          placeholder="Filtrar por película"
          style={{ width: '250px' }}
          showClear
        />
      </div>
    );
  };

  /**
   * Template del toolbar derecho
   */
  const rightToolbarTemplate = () => {
    return (
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <span className="p-input-icon-left">
          <i className="pi pi-search" />
          <InputText
            type="search"
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Buscar..."
            style={{ width: '250px' }}
          />
        </span>
        <Button
          icon="pi pi-refresh"
          className="p-button-outlined"
          onClick={loadData}
          tooltip="Recargar"
          tooltipOptions={{ position: 'top' }}
        />
      </div>
    );
  };

  if (loading) {
    return <Spinner fullScreen />;
  }

  return (
    <div className="p-4">
      <Toast ref={toast} />

      {/* Encabezado */}
      <div className="mb-4">
        <h1 className="text-3xl font-bold" style={{ color: 'var(--cinema-gold)' }}>
          Reporte de Compras
        </h1>
        <p className="text-gray-400 mt-2">Estadísticas y detalles de todas las compras del sistema</p>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Card
          style={{
            backgroundColor: 'var(--cinema-gray)',
            border: '2px solid var(--cinema-red)',
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Compras</p>
              <p className="text-3xl font-bold" style={{ color: 'var(--cinema-gold)' }}>
                {stats.totalPurchases}
              </p>
            </div>
            <i className="pi pi-shopping-cart" style={{ fontSize: '2.5rem', color: 'var(--cinema-red)' }} />
          </div>
        </Card>

        <Card
          style={{
            backgroundColor: 'var(--cinema-gray)',
            border: '2px solid var(--cinema-red)',
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Tickets</p>
              <p className="text-3xl font-bold" style={{ color: 'var(--cinema-gold)' }}>
                {stats.totalTickets}
              </p>
            </div>
            <i className="pi pi-ticket" style={{ fontSize: '2.5rem', color: 'var(--cinema-red)' }} />
          </div>
        </Card>

        <Card
          style={{
            backgroundColor: 'var(--cinema-gray)',
            border: '2px solid var(--cinema-red)',
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Ingresos Totales</p>
              <p className="text-2xl font-bold" style={{ color: 'var(--cinema-gold)' }}>
                {formatCurrency(stats.totalRevenue)}
              </p>
            </div>
            <i className="pi pi-dollar" style={{ fontSize: '2.5rem', color: 'var(--cinema-red)' }} />
          </div>
        </Card>

        <Card
          style={{
            backgroundColor: 'var(--cinema-gray)',
            border: '2px solid var(--cinema-red)',
          }}
        >
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-sm">Confirmadas</span>
              <Tag value={stats.confirmedPurchases} severity="success" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Pendientes</span>
              <Tag value={stats.pendingPurchases} severity="warning" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Canceladas</span>
              <Tag value={stats.cancelledPurchases} severity="danger" />
            </div>
          </div>
        </Card>
      </div>

      {/* Toolbar */}
      <Toolbar
        className="mb-4"
        left={leftToolbarTemplate}
        right={rightToolbarTemplate}
        style={{ backgroundColor: 'var(--cinema-gray)', border: '1px solid var(--cinema-red)' }}
      />

      {/* DataTable */}
      <DataTable
        value={filteredPurchases}
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25, 50]}
        globalFilter={globalFilter}
        emptyMessage="No se encontraron compras"
        responsiveLayout="scroll"
        stripedRows
        style={{
          backgroundColor: 'var(--cinema-gray)',
          border: '1px solid var(--cinema-red)',
        }}
      >
        <Column field="id" header="ID" sortable style={{ width: '5%' }} />
        <Column header="Película" body={movieBodyTemplate} sortable sortField="movieTitle" style={{ width: '20%' }} />
        <Column header="Usuario" body={userBodyTemplate} sortable sortField="userName" style={{ width: '18%' }} />
        <Column
          field="purchaseDate"
          header="Fecha"
          body={dateBodyTemplate}
          sortable
          style={{ width: '12%' }}
        />
        <Column field="totalTickets" header="Tickets" sortable style={{ width: '8%' }} />
        <Column
          field="totalAmount"
          header="Monto Total"
          body={amountBodyTemplate}
          sortable
          style={{ width: '12%' }}
        />
        <Column
          field="status"
          header="Estado"
          body={statusBodyTemplate}
          sortable
          style={{ width: '12%' }}
        />
        <Column header="Acciones" body={actionBodyTemplate} style={{ width: '8%' }} />
      </DataTable>

      {/* Dialog de detalles de la compra */}
      <Dialog
        visible={detailDialogVisible}
        style={{ width: '650px' }}
        header="Detalles de la Compra"
        modal
        onHide={() => setDetailDialogVisible(false)}
      >
        {selectedPurchase && (
          <div className="p-4">
            {/* Información de la compra */}
            <div className="mb-4 pb-4" style={{ borderBottom: '1px solid var(--cinema-red)' }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--cinema-gold)' }}>
                Información de la Compra
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">ID de Compra</p>
                  <p className="font-semibold">{selectedPurchase.id}</p>
                </div>
                
                <div>
                  <p className="text-gray-400 text-sm mb-1">Estado</p>
                  <div>{statusBodyTemplate(selectedPurchase)}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-3">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Fecha de Compra</p>
                  <p className="font-semibold">{formatDate(selectedPurchase.purchaseDate)}</p>
                </div>
                
                <div>
                  <p className="text-gray-400 text-sm mb-1">Total de Tickets</p>
                  <p className="font-semibold">{selectedPurchase.totalTickets}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-3">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Precio Unitario</p>
                  <p className="font-semibold">{formatCurrency(selectedPurchase.unitPrice)}</p>
                </div>
                
                <div>
                  <p className="text-gray-400 text-sm mb-1">Monto Total</p>
                  <p className="font-semibold text-xl" style={{ color: 'var(--cinema-gold)' }}>
                    {formatCurrency(selectedPurchase.totalAmount)}
                  </p>
                </div>
              </div>
            </div>

            {/* Información de la película */}
            <div className="mb-4 pb-4" style={{ borderBottom: '1px solid var(--cinema-red)' }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--cinema-gold)' }}>
                Película
              </h3>
              
              <div className="flex items-center gap-3">
                <img
                  src={selectedPurchase.movieImageUrl || 'https://via.placeholder.com/100x150?text=Sin+Imagen'}
                  alt={selectedPurchase.movieTitle || 'Película'}
                  style={{ width: '80px', height: '120px', objectFit: 'cover', borderRadius: '4px' }}
                />
                <div>
                  <p className="font-bold text-lg">{selectedPurchase.movieTitle || 'Película desconocida'}</p>
                  <p className="text-gray-400 text-sm">ID: {selectedPurchase.movieId}</p>
                </div>
              </div>
            </div>

            {/* Información del usuario */}
            <div className="mb-4 pb-4" style={{ borderBottom: '1px solid var(--cinema-red)' }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--cinema-gold)' }}>
                Usuario
              </h3>
              
              <div>
                <p className="text-gray-400 text-sm mb-1">Nombre</p>
                <p className="font-semibold">{selectedPurchase.userName || 'Usuario desconocido'}</p>
              </div>

              <div className="mt-3">
                <p className="text-gray-400 text-sm mb-1">Email</p>
                <p className="font-semibold">{selectedPurchase.userEmail || 'N/A'}</p>
              </div>

              <div className="mt-3">
                <p className="text-gray-400 text-sm mb-1">ID de Usuario</p>
                <p className="font-semibold">{selectedPurchase.userId}</p>
              </div>
            </div>

            {/* Tickets */}
            <div className="mb-4">
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--cinema-gold)' }}>
                Tickets ({tickets.length})
              </h3>
              
              {tickets.length > 0 ? (
                <div className="grid grid-cols-1 gap-2">
                  {tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="p-3"
                      style={{
                        backgroundColor: 'var(--cinema-dark)',
                        border: '1px solid var(--cinema-red)',
                        borderRadius: '4px',
                      }}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold">Ticket #{ticket.ticketNumber}</p>
                          <p className="text-sm text-gray-400">Asiento: {ticket.seatNumber}</p>
                        </div>
                        <Tag
                          value={ticket.status}
                          severity={ticket.status === 'VALID' ? 'success' : ticket.status === 'USED' ? 'warning' : 'danger'}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">No se encontraron tickets para esta compra</p>
              )}
            </div>

            {/* Botón de cerrar */}
            <div className="flex justify-end mt-4">
              <Button
                label="Cerrar"
                icon="pi pi-times"
                className="p-button-text"
                onClick={() => setDetailDialogVisible(false)}
              />
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default PurchaseReportPage;
