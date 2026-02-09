/* ==========================================
   USE LOCAL STORAGE HOOK - CineVortex
   Hook para gestión de localStorage con tipos
   ========================================== */

import { useState, useEffect, useCallback } from 'react';

/**
 * Hook personalizado para gestionar localStorage con tipos
 * @param key - Clave del localStorage
 * @param initialValue - Valor inicial
 * @returns [valor, setter, remover]
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T) => void, () => void] {
  // Estado para almacenar el valor
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error leyendo localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  /**
   * Guarda el valor en localStorage
   */
  const setValue = useCallback(
    (value: T) => {
      try {
        setStoredValue(value);
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.error(`Error guardando localStorage key "${key}":`, error);
      }
    },
    [key]
  );

  /**
   * Remueve el valor del localStorage
   */
  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removiendo localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  /**
   * Sincroniza cambios de localStorage entre tabs
   */
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error('Error parseando storage event:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue, removeValue];
}

export default useLocalStorage;
