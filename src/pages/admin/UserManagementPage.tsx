/* ==========================================
   USER MANAGEMENT PAGE - CineVortex
   Página de gestión de usuarios (ADMIN)
   ========================================== */

import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Tag } from 'primereact/tag';
import { confirmDialog } from 'primereact/confirmdialog';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import type { UserResponse } from '@/types/user.types';
import { UserRole, UserStatus } from '@/types/user.types';
import { getAllUsersAdmin, deactivateUserAdmin } from '@/api/users.api';
import { formatDate, formatPhoneNumber } from '@/utils/format.utils';
import { Spinner } from '@/components/common';

/**
 * Página de gestión de usuarios para administradores
 */
export const UserManagementPage: React.FC = () => {
  const [users, setUsers] = useState<UserResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedUser, setSelectedUser] = useState<UserResponse | null>(null);
  const [detailDialogVisible, setDetailDialogVisible] = useState<boolean>(false);
  const [globalFilter, setGlobalFilter] = useState<string>('');
  const toast = useRef<Toast>(null);

  /**
   * Carga los usuarios al montar el componente
   */
  useEffect(() => {
    loadUsers();
  }, []);

  /**
   * Obtiene todos los usuarios
   */
  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await getAllUsersAdmin();
      setUsers(data);
    } catch (error) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudieron cargar los usuarios',
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * Abre el diálogo de detalles del usuario
   */
  const openDetailDialog = (user: UserResponse) => {
    setSelectedUser(user);
    setDetailDialogVisible(true);
  };

  /**
   * Confirma y desactiva un usuario
   */
  const confirmDeactivateUser = (user: UserResponse) => {
    confirmDialog({
      message: `¿Estás seguro de desactivar al usuario "${user.firstName} ${user.lastName}"?`,
      header: 'Confirmar Desactivación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, desactivar',
      rejectLabel: 'Cancelar',
      acceptClassName: 'p-button-danger',
      accept: () => handleDeactivateUser(user.id),
    });
  };

  /**
   * Desactiva un usuario
   */
  const handleDeactivateUser = async (userId: number) => {
    try {
      await deactivateUserAdmin(userId);
      toast.current?.show({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Usuario desactivado correctamente',
      });
      loadUsers();
    } catch (error: any) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: error.response?.data?.message || 'Error al desactivar el usuario',
      });
    }
  };

  /**
   * Template para la columna de rol
   */
  const roleBodyTemplate = (rowData: UserResponse) => {
    const roleConfig = {
      [UserRole.ADMIN]: { severity: 'danger' as const, label: 'ADMIN', icon: 'pi-shield' },
      [UserRole.USER]: { severity: 'info' as const, label: 'USER', icon: 'pi-user' },
    };

    const config = roleConfig[rowData.role];
    return (
      <Tag value={config.label} severity={config.severity} icon={`pi ${config.icon}`} />
    );
  };

  /**
   * Template para la columna de estado
   */
  const statusBodyTemplate = (rowData: UserResponse) => {
    const statusConfig = {
      [UserStatus.ACTIVE]: { severity: 'success' as const, label: 'Activo' },
      [UserStatus.INACTIVE]: { severity: 'danger' as const, label: 'Inactivo' },
    };

    const config = statusConfig[rowData.status];
    return <Tag value={config.label} severity={config.severity} />;
  };

  /**
   * Template para la columna de fecha de registro
   */
  const createdAtBodyTemplate = (rowData: UserResponse) => {
    return formatDate(rowData.createdAt);
  };

  /**
   * Template para la columna de último login
   */
  const lastLoginBodyTemplate = (rowData: UserResponse) => {
    return rowData.lastLogin ? formatDate(rowData.lastLogin) : 'Nunca';
  };

  /**
   * Template para la columna de teléfono
   */
  const phoneBodyTemplate = (rowData: UserResponse) => {
    return rowData.phoneNumber ? formatPhoneNumber(rowData.phoneNumber) : 'N/A';
  };

  /**
   * Template para la columna de nombre completo
   */
  const fullNameBodyTemplate = (rowData: UserResponse) => {
    return `${rowData.firstName} ${rowData.lastName}`;
  };

  /**
   * Template para la columna de documento
   */
  const documentBodyTemplate = (rowData: UserResponse) => {
    return `${rowData.documentType} ${rowData.documentNumber}`;
  };

  /**
   * Template para la columna de acciones
   */
  const actionBodyTemplate = (rowData: UserResponse) => {
    return (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button
          icon="pi pi-eye"
          className="p-button-rounded p-button-info p-button-sm"
          onClick={() => openDetailDialog(rowData)}
          tooltip="Ver detalles"
          tooltipOptions={{ position: 'top' }}
        />
        {rowData.status === UserStatus.ACTIVE && (
          <Button
            icon="pi pi-ban"
            className="p-button-rounded p-button-warning p-button-sm"
            onClick={() => confirmDeactivateUser(rowData)}
            tooltip="Desactivar"
            tooltipOptions={{ position: 'top' }}
          />
        )}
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
          onClick={loadUsers}
          tooltip="Recargar"
          tooltipOptions={{ position: 'top' }}
        />
      </div>
    );
  };

  /**
   * Template del toolbar izquierdo
   */
  const leftToolbarTemplate = () => {
    return (
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div>
          <i className="pi pi-users" style={{ fontSize: '1.5rem', color: 'var(--cinema-gold)' }} />
          <span style={{ marginLeft: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
            Total: {users.length} usuarios
          </span>
        </div>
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
          Gestión de Usuarios
        </h1>
        <p className="text-gray-400 mt-2">Administra todos los usuarios registrados en el sistema</p>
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
        value={users}
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25, 50]}
        globalFilter={globalFilter}
        emptyMessage="No se encontraron usuarios"
        responsiveLayout="scroll"
        stripedRows
        style={{
          backgroundColor: 'var(--cinema-gray)',
          border: '1px solid var(--cinema-red)',
        }}
      >
        <Column field="id" header="ID" sortable style={{ width: '5%' }} />
        <Column
          header="Nombre Completo"
          body={fullNameBodyTemplate}
          sortable
          sortField="firstName"
          style={{ width: '15%' }}
        />
        <Column field="email" header="Email" sortable style={{ width: '18%' }} />
        <Column
          header="Documento"
          body={documentBodyTemplate}
          sortable
          sortField="documentNumber"
          style={{ width: '12%' }}
        />
        <Column header="Teléfono" body={phoneBodyTemplate} style={{ width: '10%' }} />
        <Column
          field="role"
          header="Rol"
          body={roleBodyTemplate}
          sortable
          style={{ width: '8%' }}
        />
        <Column
          field="status"
          header="Estado"
          body={statusBodyTemplate}
          sortable
          style={{ width: '8%' }}
        />
        <Column
          field="createdAt"
          header="Registro"
          body={createdAtBodyTemplate}
          sortable
          style={{ width: '10%' }}
        />
        <Column
          field="lastLogin"
          header="Último Login"
          body={lastLoginBodyTemplate}
          sortable
          style={{ width: '10%' }}
        />
        <Column header="Acciones" body={actionBodyTemplate} style={{ width: '9%' }} />
      </DataTable>

      {/* Dialog de detalles del usuario */}
      <Dialog
        visible={detailDialogVisible}
        style={{ width: '550px' }}
        header="Detalles del Usuario"
        modal
        onHide={() => setDetailDialogVisible(false)}
      >
        {selectedUser && (
          <div className="p-4">
            {/* Información básica */}
            <div className="mb-4 pb-4" style={{ borderBottom: '1px solid var(--cinema-red)' }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--cinema-gold)' }}>
                Información Personal
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">ID</p>
                  <p className="font-semibold">{selectedUser.id}</p>
                </div>
                
                <div>
                  <p className="text-gray-400 text-sm mb-1">Rol</p>
                  <div>{roleBodyTemplate(selectedUser)}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-3">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Nombre</p>
                  <p className="font-semibold">{selectedUser.firstName}</p>
                </div>
                
                <div>
                  <p className="text-gray-400 text-sm mb-1">Apellido</p>
                  <p className="font-semibold">{selectedUser.lastName}</p>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-gray-400 text-sm mb-1">Email</p>
                <p className="font-semibold">{selectedUser.email}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-3">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Tipo de Documento</p>
                  <p className="font-semibold">{selectedUser.documentType}</p>
                </div>
                
                <div>
                  <p className="text-gray-400 text-sm mb-1">Número de Documento</p>
                  <p className="font-semibold">{selectedUser.documentNumber}</p>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-gray-400 text-sm mb-1">Teléfono</p>
                <p className="font-semibold">
                  {selectedUser.phoneNumber ? formatPhoneNumber(selectedUser.phoneNumber) : 'No registrado'}
                </p>
              </div>
            </div>

            {/* Información del sistema */}
            <div className="mb-4 pb-4" style={{ borderBottom: '1px solid var(--cinema-red)' }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--cinema-gold)' }}>
                Información del Sistema
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Estado</p>
                  <div>{statusBodyTemplate(selectedUser)}</div>
                </div>
                
                <div>
                  <p className="text-gray-400 text-sm mb-1">Fecha de Registro</p>
                  <p className="font-semibold">{formatDate(selectedUser.createdAt)}</p>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-gray-400 text-sm mb-1">Último Inicio de Sesión</p>
                <p className="font-semibold">
                  {selectedUser.lastLogin ? formatDate(selectedUser.lastLogin) : 'Nunca ha iniciado sesión'}
                </p>
              </div>
            </div>

            {/* Botones */}
            <div className="flex justify-end gap-2 mt-4">
              <Button
                label="Cerrar"
                icon="pi pi-times"
                className="p-button-text"
                onClick={() => setDetailDialogVisible(false)}
              />
              {selectedUser.status === UserStatus.ACTIVE && (
                <Button
                  label="Desactivar Usuario"
                  icon="pi pi-ban"
                  className="p-button-warning"
                  onClick={() => {
                    setDetailDialogVisible(false);
                    confirmDeactivateUser(selectedUser);
                  }}
                />
              )}
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default UserManagementPage;
