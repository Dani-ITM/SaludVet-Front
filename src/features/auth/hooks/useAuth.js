import { useAuthContext } from '../context/AuthContext';
import { loginUser, registerUser, logoutUser as apiLogoutUser } from '../../../api/auth';
import { removeUserById } from '../../../utils/mockData';

/**
 * Hook personalizado para manejar la autenticación
 * Proporciona una interfaz simplificada para todas las operaciones de auth
 */
export const useAuth = () => {
  const context = useAuthContext();

  /**
   * Función para hacer login
   * @param {string} email - Email del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {Promise} - Promise que se resuelve con el resultado del login
   */
  const login = async (email, password) => {
    try {
      context.clearError();
      
      const response = await loginUser(email, password);
      
      if (response.user && response.token) {
        context.setAuthenticatedUser(response.user, response.token);
        return { success: true, user: response.user };
      } else {
        throw new Error('Respuesta inválida del servidor');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error en el login';
      context.setError(errorMessage);
      throw error;
    }
  };

  /**
   * Función para registrar un nuevo usuario
   * @param {Object} userData - Datos del usuario a registrar
   * @returns {Promise} - Promise que se resuelve con el resultado del registro
   */
  const register = async (userData) => {
    try {
      context.clearError();
      
      const response = await registerUser(userData);
      
      if (response.user) {
        // No autenticar automáticamente después del registro
        // Resetear el estado a IDLE para evitar el spinner
        console.log('🔄 Registro exitoso, reseteando estado a IDLE');
        context.resetToIdle();
        return { success: true, user: response.user, message: response.message };
      } else {
        throw new Error('Respuesta inválida del servidor');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error en el registro';
      context.setError(errorMessage);
      throw error;
    }
  };

  /**
   * Función para cerrar sesión
   * @returns {Promise} - Promise que se resuelve cuando se cierra la sesión
   */
  const logout = async () => {
    try {
      if (context.token) {
        // Intentar hacer logout en el servidor
        await apiLogoutUser(context.token);
      }
    } catch (error) {
      console.error('Error en logout del servidor:', error);
      // Continuar con el logout local incluso si falla en el servidor
    } finally {
      // Siempre limpiar el estado local
      context.logout();
    }
  };

  /**
   * Función para actualizar datos del usuario
   * @param {Object} userData - Datos del usuario a actualizar
   */
  const updateUser = (userData) => {
    context.updateUser(userData);
  };

  /**
   * Función para limpiar errores
   */
  const clearError = () => {
    context.clearError();
  };

  /**
   * Función para eliminar un usuario (solo en modo desarrollo)
   * @param {number} userId - ID del usuario a eliminar
   * @returns {boolean} - true si se eliminó correctamente
   */
  const deleteUser = (userId) => {
    try {
      const success = removeUserById(userId);
      if (success) {
        // Forzar re-render del componente
        context.forceUpdate();
      }
      return success;
    } catch (error) {
      console.error('Error eliminando usuario:', error);
      return false;
    }
  };

  return {
    // Estado
    user: context.user,
    token: context.token,
    isAuthenticated: context.isAuthenticated,
    status: context.status,
    error: context.error,
    isLoading: context.isLoading,
    isIdle: context.isIdle,
    
    // Funciones
    login,
    register,
    logout,
    updateUser,
    clearError,
    deleteUser
  };
}; 