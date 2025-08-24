import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { verifyToken } from '../../../api/auth';

// Estados de la autenticación
const AUTH_STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  AUTHENTICATED: 'authenticated',
  UNAUTHENTICATED: 'unauthenticated',
  ERROR: 'error'
};

// Acciones del reducer
const AUTH_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_USER: 'SET_USER',
  SET_ERROR: 'SET_ERROR',
  CLEAR_USER: 'CLEAR_USER',
  UPDATE_USER: 'UPDATE_USER'
};

// Estado inicial
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  status: AUTH_STATES.IDLE,
  error: null
};

// Reducer para manejar el estado de autenticación
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        status: AUTH_STATES.LOADING,
        error: null
      };
    
    case AUTH_ACTIONS.SET_USER:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        status: AUTH_STATES.AUTHENTICATED,
        error: null
      };
    
    case AUTH_ACTIONS.SET_ERROR:
      return {
        ...state,
        status: AUTH_STATES.ERROR,
        error: action.payload,
        user: null,
        token: null,
        isAuthenticated: false
      };
    
    case AUTH_ACTIONS.CLEAR_USER:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        status: AUTH_STATES.UNAUTHENTICATED,
        error: null
      };
    
    case AUTH_ACTIONS.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      };
    
    default:
      return state;
  }
};

// Crear el contexto
const AuthContext = createContext();

// Hook personalizado para usar el contexto
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext debe ser usado dentro de un AuthProvider');
  }
  return context;
};

// Proveedor del contexto
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const [storedToken, setStoredToken, removeStoredToken] = useLocalStorage('authToken', null);
  const [storedUser, setStoredUser, removeStoredUser] = useLocalStorage('authUser', null);
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  // Verificar token al inicializar
  useEffect(() => {
    const initializeAuth = async () => {
      console.log('🔍 useEffect ejecutándose:', { storedToken: !!storedToken, storedUser: !!storedUser, isAuthenticated: state.isAuthenticated });
      if (storedToken && storedUser && !state.isAuthenticated) {
        try {
          dispatch({ type: AUTH_ACTIONS.SET_LOADING });
          
          // Verificar si el token sigue siendo válido
          const response = await verifyToken(storedToken);
          
          if (response.user) {
            dispatch({
              type: AUTH_ACTIONS.SET_USER,
              payload: {
                user: response.user,
                token: storedToken
              }
            });
          } else {
            // Token inválido, limpiar almacenamiento
            removeStoredToken();
            removeStoredUser();
            dispatch({ type: AUTH_ACTIONS.CLEAR_USER });
          }
        } catch (error) {
          console.error('Error verificando token:', error);
          removeStoredToken();
          removeStoredUser();
          dispatch({ type: AUTH_ACTIONS.CLEAR_USER });
        }
      }
    };

    initializeAuth();
  }, [storedToken, storedUser, removeStoredToken, removeStoredUser, state.isAuthenticated]);

  // Función para establecer usuario autenticado
  const setAuthenticatedUser = (user, token) => {
    setStoredToken(token);
    setStoredUser(user);
    dispatch({
      type: AUTH_ACTIONS.SET_USER,
      payload: { user, token }
    });
  };

  // Función para cerrar sesión
  const logout = () => {
    removeStoredToken();
    removeStoredUser();
    dispatch({ type: AUTH_ACTIONS.CLEAR_USER });
  };

  // Función para actualizar datos del usuario
  const updateUser = (userData) => {
    const updatedUser = { ...state.user, ...userData };
    setStoredUser(updatedUser);
    dispatch({
      type: AUTH_ACTIONS.UPDATE_USER,
      payload: userData
    });
  };

  // Función para establecer error
  const setError = (error) => {
    dispatch({
      type: AUTH_ACTIONS.SET_ERROR,
      payload: error
    });
  };

  // Función para limpiar error
  const clearError = () => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING });
  };

  // Función para resetear el estado a IDLE
  const resetToIdle = () => {
    console.log('🔄 Reseteando estado a IDLE desde contexto');
    // Limpiar localStorage para evitar que el useEffect se ejecute
    removeStoredToken();
    removeStoredUser();
    dispatch({ type: AUTH_ACTIONS.CLEAR_USER });
  };

  // Valor del contexto
  const contextValue = {
    // Estado
    user: state.user,
    token: state.token,
    isAuthenticated: state.isAuthenticated,
    status: state.status,
    error: state.error,
    
    // Funciones
    setAuthenticatedUser,
    logout,
    updateUser,
    setError,
    clearError,
    resetToIdle,
    forceUpdate,
    
    // Estados de carga
    isLoading: state.status === AUTH_STATES.LOADING,
    isIdle: state.status === AUTH_STATES.IDLE
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext; 