// API para autenticación

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

/**
 * Función para hacer login del usuario
 * @param {string} email - Email del usuario
 * @param {string} password - Contraseña del usuario
 * @returns {Promise} - Promise con la respuesta del servidor
 */
export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error en el login');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error en loginUser:', error);
    throw error;
  }
};

/**
 * Función para registrar un nuevo usuario
 * @param {Object} userData - Datos del usuario a registrar
 * @returns {Promise} - Promise con la respuesta del servidor
 */
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error en el registro');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error en registerUser:', error);
    throw error;
  }
};

/**
 * Función para cerrar sesión
 * @param {string} token - Token del usuario
 * @returns {Promise} - Promise con la respuesta del servidor
 */
export const logoutUser = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error en el logout');
    }

    return { success: true };
  } catch (error) {
    console.error('Error en logoutUser:', error);
    throw error;
  }
};

/**
 * Función para verificar si el token es válido
 * @param {string} token - Token del usuario
 * @returns {Promise} - Promise con la respuesta del servidor
 */
export const verifyToken = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/verify`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Token inválido');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error en verifyToken:', error);
    throw error;
  }
}; 