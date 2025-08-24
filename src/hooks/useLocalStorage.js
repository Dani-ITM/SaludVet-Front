import { useState } from 'react';

/**
 * Hook personalizado para manejar localStorage
 * @param {string} key - La clave para almacenar en localStorage
 * @param {any} initialValue - El valor inicial si no existe en localStorage
 * @returns {array} - [storedValue, setValue]
 */
export const useLocalStorage = (key, initialValue) => {
  // Estado para almacenar nuestro valor
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Obtener del localStorage por key
      const item = window.localStorage.getItem(key);
      // Parsear el item almacenado o retornar initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // Si hay error, retornar initialValue
      console.error(`Error leyendo localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Función para establecer el valor
  const setValue = (value) => {
    try {
      // Permitir que value sea una función para que tengamos la misma API que useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Guardar en el estado
      setStoredValue(valueToStore);
      // Guardar en localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      // Si hay error, solo actualizar el estado
      console.error(`Error estableciendo localStorage key "${key}":`, error);
      setStoredValue(value);
    }
  };

  // Función para remover el valor
  const removeValue = () => {
    try {
      // Remover del localStorage
      window.localStorage.removeItem(key);
      // Resetear el estado
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removiendo localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue, removeValue];
}; 