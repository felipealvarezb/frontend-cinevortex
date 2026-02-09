/* ==========================================
   MOVIE MANAGEMENT PAGE - CineVortex
   Página de gestión de películas (ADMIN)
   ========================================== */

import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { Tag } from 'primereact/tag';
import { FileUpload } from 'primereact/fileupload';
import { confirmDialog } from 'primereact/confirmdialog';
import { Toast } from 'primereact/toast';
import { Toolbar } from 'primereact/toolbar';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { MovieResponse, MovieFormData, CreateMovieRequest, UpdateMovieRequest } from '@/types/movie.types';
import { MovieStatus } from '@/types/movie.types';
import { getMovies, createMovie, updateMovie, deleteMovie } from '@/api/movies.api';
import { movieSchema } from '@/utils/validation.utils';
import { MOVIE_GENRES, MOVIE_STATUS_OPTIONS, MOVIE_RATINGS } from '@/utils/constants';
import { formatDate } from '@/utils/format.utils';
import { Spinner } from '@/components/common';

/**
 * Página de gestión de películas para administradores
 */
export const MovieManagementPage: React.FC = () => {
  const [movies, setMovies] = useState<MovieResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [dialogVisible, setDialogVisible] = useState<boolean>(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [selectedMovie, setSelectedMovie] = useState<MovieResponse | null>(null);
  const [globalFilter, setGlobalFilter] = useState<string>('');
  const [previewImage, setPreviewImage] = useState<string>('');
  const toast = useRef<Toast>(null);

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<MovieFormData>({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      title: '',
      originalTitle: '',
      description: '',
      genre: '',
      releaseDate: '',
      director: '',
      rating: '',
      language: 'Español',
      image: undefined,
      status: MovieStatus.ACTIVE,
    },
  });

  // Watch para ver cuando cambia el archivo de imagen
  const imageFile = watch('image');

  /**
   * Carga las películas al montar el componente
   */
  useEffect(() => {
    loadMovies();
  }, []);

  /**
   * Actualiza la vista previa cuando se selecciona un archivo
   */
  useEffect(() => {
    if (imageFile && imageFile.length > 0) {
      const file = imageFile[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [imageFile]);

  /**
   * Obtiene todas las películas
   */
  const loadMovies = async () => {
    try {
      setLoading(true);
      const data = await getMovies();
      setMovies(data);
    } catch (error) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudieron cargar las películas',
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * Abre el diálogo para crear película
   */
  const openNewDialog = () => {
    reset({
      title: '',
      originalTitle: '',
      description: '',
      genre: '',
      releaseDate: '',
      director: '',
      rating: '',
      language: 'Español',
      image: undefined,
      status: MovieStatus.ACTIVE,
    });
    setIsEditMode(false);
    setSelectedMovie(null);
    setPreviewImage('');
    setDialogVisible(true);
  };

  /**
   * Abre el diálogo para editar película
   */
  const openEditDialog = (movie: MovieResponse) => {
    reset({
      title: movie.title,
      originalTitle: movie.originalTitle || '',
      description: movie.description || '',
      genre: movie.genre || '',
      releaseDate: movie.releaseDate || '',
      director: movie.director || '',
      rating: movie.rating || '',
      language: movie.language || 'Español',
      image: undefined,
      status: movie.status,
    });
    setIsEditMode(true);
    setSelectedMovie(movie);
    setPreviewImage(movie.imageUrl || '');
    setDialogVisible(true);
  };

  /**
   * Guarda una película (crear o actualizar)
   */
  const onSubmit = async (data: MovieFormData) => {
    try {
      if (isEditMode && selectedMovie) {
        // Actualizar película existente
        const updateData: UpdateMovieRequest = {
          title: data.title,
          originalTitle: data.originalTitle || undefined,
          description: data.description || undefined,
          genre: data.genre || undefined,
          releaseDate: data.releaseDate || undefined,
          director: data.director || undefined,
          rating: data.rating || undefined,
          language: data.language || undefined,
          image: data.image && data.image.length > 0 ? data.image[0] : undefined,
          status: data.status,
        };
        await updateMovie(selectedMovie.id, updateData);
        toast.current?.show({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Película actualizada correctamente',
        });
      } else {
        // Crear nueva película
        const createData: CreateMovieRequest = {
          title: data.title,
          originalTitle: data.originalTitle || undefined,
          description: data.description || undefined,
          genre: data.genre || undefined,
          releaseDate: data.releaseDate || undefined,
          director: data.director || undefined,
          rating: data.rating || undefined,
          language: data.language || undefined,
          image: data.image && data.image.length > 0 ? data.image[0] : undefined,
          status: data.status,
        };
        await createMovie(createData);
        toast.current?.show({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Película creada correctamente',
        });
      }
      setDialogVisible(false);
      loadMovies();
    } catch (error: any) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: error.response?.data?.message || 'Error al guardar la película',
      });
    }
  };

  /**
   * Confirma y elimina una película
   */
  const confirmDeleteMovie = (movie: MovieResponse) => {
    confirmDialog({
      message: `¿Estás seguro de eliminar la película "${movie.title}"?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptClassName: 'p-button-danger',
      accept: () => handleDeleteMovie(movie.id),
    });
  };

  /**
   * Elimina una película
   */
  const handleDeleteMovie = async (movieId: number) => {
    try {
      await deleteMovie(movieId);
      toast.current?.show({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Película eliminada correctamente',
      });
      loadMovies();
    } catch (error: any) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: error.response?.data?.message || 'Error al eliminar la película',
      });
    }
  };

  /**
   * Template para la columna de imagen
   */
  const imageBodyTemplate = (rowData: MovieResponse) => {
    return (
      <img
        src={rowData.imageUrl || 'https://via.placeholder.com/100x150?text=Sin+Imagen'}
        alt={rowData.title}
        style={{ width: '60px', height: '90px', objectFit: 'cover', borderRadius: '4px' }}
      />
    );
  };

  /**
   * Template para la columna de estado
   */
  const statusBodyTemplate = (rowData: MovieResponse) => {
    const statusConfig = {
      [MovieStatus.ACTIVE]: { severity: 'success' as const, label: 'Activa' },
      [MovieStatus.COMING_SOON]: { severity: 'warning' as const, label: 'Próximamente' },
      [MovieStatus.INACTIVE]: { severity: 'danger' as const, label: 'Inactiva' },
    };

    const config = statusConfig[rowData.status];
    return <Tag value={config.label} severity={config.severity} />;
  };

  /**
   * Template para la columna de fecha de estreno
   */
  const releaseDateBodyTemplate = (rowData: MovieResponse) => {
    return rowData.releaseDate ? formatDate(rowData.releaseDate) : 'N/A';
  };

  /**
   * Template para la columna de acciones
   */
  const actionBodyTemplate = (rowData: MovieResponse) => {
    return (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-info p-button-sm"
          onClick={() => openEditDialog(rowData)}
          tooltip="Editar"
          tooltipOptions={{ position: 'top' }}
        />
        <Button
          icon="pi pi-trash"
          className="p-button-rounded p-button-danger p-button-sm"
          onClick={() => confirmDeleteMovie(rowData)}
          tooltip="Eliminar"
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
      <Button
        label="Nueva Película"
        icon="pi pi-plus"
        className="p-button-success"
        onClick={openNewDialog}
      />
    );
  };

  /**
   * Template del toolbar derecho
   */
  const rightToolbarTemplate = () => {
    return (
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
    );
  };

  /**
   * Encabezado del diálogo
   */
  const dialogHeader = isEditMode ? 'Editar Película' : 'Nueva Película';

  if (loading) {
    return <Spinner fullScreen />;
  }

  return (
    <div className="p-4">
      <Toast ref={toast} />

      {/* Encabezado */}
      <div className="mb-4">
        <h1 className="text-3xl font-bold" style={{ color: 'var(--cinema-gold)' }}>
          Gestión de Películas
        </h1>
        <p className="text-gray-400 mt-2">Administra el catálogo de películas del cine</p>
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
        value={movies}
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25, 50]}
        globalFilter={globalFilter}
        emptyMessage="No se encontraron películas"
        responsiveLayout="scroll"
        stripedRows
        style={{
          backgroundColor: 'var(--cinema-gray)',
          border: '1px solid var(--cinema-red)',
        }}
      >
        <Column field="id" header="ID" sortable style={{ width: '5%' }} />
        <Column header="Imagen" body={imageBodyTemplate} style={{ width: '8%' }} />
        <Column field="title" header="Título" sortable style={{ width: '20%' }} />
        <Column field="genre" header="Género" sortable style={{ width: '12%' }} />
        <Column field="director" header="Director" sortable style={{ width: '15%' }} />
        <Column
          field="releaseDate"
          header="Estreno"
          body={releaseDateBodyTemplate}
          sortable
          style={{ width: '10%' }}
        />
        <Column field="rating" header="Rating" sortable style={{ width: '8%' }} />
        <Column
          field="status"
          header="Estado"
          body={statusBodyTemplate}
          sortable
          style={{ width: '12%' }}
        />
        <Column header="Acciones" body={actionBodyTemplate} style={{ width: '10%' }} />
      </DataTable>

      {/* Dialog para crear/editar película */}
      <Dialog
        visible={dialogVisible}
        style={{ width: '650px' }}
        header={dialogHeader}
        modal
        className="p-fluid"
        onHide={() => setDialogVisible(false)}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="p-4">
          {/* Título */}
          <div className="mb-4">
            <label htmlFor="title" className="block mb-2 font-semibold">
              Título *
            </label>
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <InputText
                  id="title"
                  {...field}
                  className={errors.title ? 'p-invalid' : ''}
                  placeholder="Ej: Avengers: Endgame"
                />
              )}
            />
            {errors.title && (
              <small className="p-error block mt-1">{errors.title.message}</small>
            )}
          </div>

          {/* Título Original */}
          <div className="mb-4">
            <label htmlFor="originalTitle" className="block mb-2 font-semibold">
              Título Original
            </label>
            <Controller
              name="originalTitle"
              control={control}
              render={({ field }) => (
                <InputText id="originalTitle" {...field} placeholder="Ej: Avengers: Endgame" />
              )}
            />
          </div>

          {/* Descripción */}
          <div className="mb-4">
            <label htmlFor="description" className="block mb-2 font-semibold">
              Descripción
            </label>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <InputTextarea
                  id="description"
                  {...field}
                  rows={4}
                  placeholder="Descripción de la película..."
                />
              )}
            />
          </div>

          {/* Género y Rating */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="genre" className="block mb-2 font-semibold">
                Género
              </label>
              <Controller
                name="genre"
                control={control}
                render={({ field }) => (
                  <Dropdown
                    id="genre"
                    {...field}
                    options={MOVIE_GENRES}
                    placeholder="Selecciona un género"
                    showClear
                  />
                )}
              />
            </div>

            <div>
              <label htmlFor="rating" className="block mb-2 font-semibold">
                Clasificación
              </label>
              <Controller
                name="rating"
                control={control}
                render={({ field }) => (
                  <Dropdown
                    id="rating"
                    {...field}
                    options={MOVIE_RATINGS}
                    placeholder="Selecciona clasificación"
                    showClear
                  />
                )}
              />
            </div>
          </div>

          {/* Director y Lenguaje */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="director" className="block mb-2 font-semibold">
                Director
              </label>
              <Controller
                name="director"
                control={control}
                render={({ field }) => (
                  <InputText id="director" {...field} placeholder="Ej: Christopher Nolan" />
                )}
              />
            </div>

            <div>
              <label htmlFor="language" className="block mb-2 font-semibold">
                Idioma
              </label>
              <Controller
                name="language"
                control={control}
                render={({ field }) => (
                  <InputText id="language" {...field} placeholder="Ej: Español, Inglés" />
                )}
              />
            </div>
          </div>

          {/* Fecha de Estreno y Estado */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="releaseDate" className="block mb-2 font-semibold">
                Fecha de Estreno
              </label>
              <Controller
                name="releaseDate"
                control={control}
                render={({ field }) => (
                  <Calendar
                    id="releaseDate"
                    value={field.value ? new Date(field.value) : null}
                    onChange={(e) => {
                      if (e.value) {
                        const date = e.value as Date;
                        const formatted = date.toISOString().split('T')[0];
                        field.onChange(formatted);
                      } else {
                        field.onChange('');
                      }
                    }}
                    dateFormat="yy-mm-dd"
                    placeholder="YYYY-MM-DD"
                    showIcon
                  />
                )}
              />
            </div>

            <div>
              <label htmlFor="status" className="block mb-2 font-semibold">
                Estado *
              </label>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Dropdown
                    id="status"
                    {...field}
                    options={MOVIE_STATUS_OPTIONS}
                    placeholder="Selecciona el estado"
                  />
                )}
              />
              {errors.status && (
                <small className="p-error block mt-1">{errors.status.message}</small>
              )}
            </div>
          </div>

          {/* Imagen de la Película */}
          <div className="mb-4">
            <label htmlFor="image" className="block mb-2 font-semibold">
              Imagen de la Película {!isEditMode && '*'}
            </label>
            <Controller
              name="image"
              control={control}
              render={({ field: { onChange, value, ...field } }) => (
                <input
                  {...field}
                  type="file"
                  id="image"
                  accept=".png,.jpg,.jpeg,image/png,image/jpeg"
                  onChange={(e) => {
                    onChange(e.target.files);
                  }}
                  className={`block w-full text-sm ${errors.image ? 'border-red-500' : ''}`}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '4px',
                    border: '1px solid #4b5563',
                    backgroundColor: '#1f2937',
                    color: '#fff',
                  }}
                />
              )}
            />
            {errors.image && (
              <small className="p-error block mt-1">{errors.image.message}</small>
            )}
            <small className="block mt-1 text-gray-400">
              Solo se permiten archivos .png y .jpg (máx. 5MB)
            </small>
            
            {/* Vista previa de la imagen */}
            {previewImage && (
              <div className="mt-3">
                <p className="text-sm mb-2 font-semibold">Vista previa:</p>
                <img
                  src={previewImage}
                  alt="Vista previa"
                  style={{
                    maxWidth: '200px',
                    maxHeight: '300px',
                    objectFit: 'cover',
                    borderRadius: '4px',
                    border: '2px solid var(--cinema-red)',
                  }}
                />
              </div>
            )}
          </div>

          {/* Botones del formulario */}
          <div className="flex justify-end gap-2 mt-6">
            <Button
              label="Cancelar"
              icon="pi pi-times"
              className="p-button-text"
              onClick={() => setDialogVisible(false)}
              type="button"
              disabled={isSubmitting}
            />
            <Button
              label={isEditMode ? 'Actualizar' : 'Crear'}
              icon="pi pi-check"
              type="submit"
              loading={isSubmitting}
              style={{ backgroundColor: 'var(--cinema-red)', border: 'none' }}
            />
          </div>
        </form>
      </Dialog>
    </div>
  );
};

export default MovieManagementPage;
