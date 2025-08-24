// API para autenticación (con soporte para mock)

// Importar funciones mock
import { 
  validateMockCredentials, 
  generateMockToken, 
  simulateNetworkDelay,
  mockUsers,
  getNextUserId,
  isEmailAlreadyRegistered
} from '../utils/mockData';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
const USE_MOCK = process.env.REACT_APP_USE_MOCK !== 'false'; // Por defecto usar mock

/**
 * Función para hacer login del usuario
 * @param {string} email - Email del usuario
 * @param {string} password - Contraseña del usuario
 * @returns {Promise} - Promise con la respuesta del servidor
 */
export const loginUser = async (email, password) => {
  try {
    // Si está habilitado el mock, usar autenticación simulada
    if (USE_MOCK) {
      console.log('🔧 Usando autenticación MOCK');
      
      // Simular delay de red
      await simulateNetworkDelay(800);
      
      // Validar credenciales mock
      const user = validateMockCredentials(email, password);
      
      if (!user) {
        throw new Error('Credenciales inválidas. Primero registra un usuario en la página de registro.');
      }
      
      // Generar token mock
      const token = generateMockToken(user);
      
      return {
        user,
        token,
        message: 'Login exitoso (MOCK)'
      };
    }
    
    // Si no está habilitado el mock, usar API real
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
    // Si está habilitado el mock, usar registro simulado
    if (USE_MOCK) {
      console.log('🔧 Usando registro MOCK');
      
      // Simular delay de red
      await simulateNetworkDelay(1000);
      
      // Verificar si el email ya existe
      if (isEmailAlreadyRegistered(userData.email)) {
        throw new Error('El email ya está registrado');
      }
      
      // Crear nuevo usuario
      const newUser = {
        id: getNextUserId(),
        name: `${userData.firstName} ${userData.lastName}`,
        email: userData.email,
        password: userData.password,
        role: userData.role,
        identificationType: userData.identificationType,
        identificationNumber: userData.identificationNumber,
        phone: userData.phone,
        firstName: userData.firstName,
        lastName: userData.lastName
      };
      
      // Agregar a la lista de usuarios mock
      mockUsers.push(newUser);
      
      // Generar token mock
      const token = generateMockToken(newUser);
      
      // Retornar usuario sin contraseña
      const { password: _, ...userWithoutPassword } = newUser;
      
      return {
        user: userWithoutPassword,
        token,
        message: 'Registro exitoso (MOCK)'
      };
    }
    
    // Si no está habilitado el mock, usar API real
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
    // Si está habilitado el mock, verificar token simulado
    if (USE_MOCK) {
      console.log('🔧 Verificando token MOCK');
      
      // Simular delay de red
      await simulateNetworkDelay(300);
      
      // Decodificar token mock (simplificado)
      try {
        const parts = token.split('.');
        if (parts.length !== 3) {
          throw new Error('Token inválido');
        }
        
        const payload = JSON.parse(atob(parts[1]));
        
        // Verificar si el token no ha expirado
        if (payload.exp < Date.now()) {
          throw new Error('Token expirado');
        }
        
        // Buscar usuario en datos mock
        const user = mockUsers.find(u => u.id === payload.userId);
        if (!user) {
          throw new Error('Usuario no encontrado');
        }
        
        // Retornar usuario sin contraseña
        const { password: _, ...userWithoutPassword } = user;
        
        return {
          user: userWithoutPassword,
          valid: true
        };
      } catch (decodeError) {
        throw new Error('Token inválido');
      }
    }
    
    // Si no está habilitado el mock, usar API real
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