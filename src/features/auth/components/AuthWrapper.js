import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import './AuthWrapper.css';

/**
 * Componente wrapper para proteger rutas
 * Redirige al login si no está autenticado
 */
const AuthWrapper = ({ 
  children, 
  onSwitchToRegister,
  showLoginPage = true,
  fallback = null,
  className = '' 
}) => {
  const { isAuthenticated, isLoading, user, logout } = useAuth();
  const [authMode, setAuthMode] = useState('login'); // 'login' o 'register'

  // Si está cargando Y no está autenticado, mostrar loading
  if (isLoading && !isAuthenticated) {
    return (
      <div className={`auth-wrapper ${className}`}>
        <div className="auth-wrapper__loading">
          <div className="auth-wrapper__spinner">
            <div className="auth-wrapper__spinner-circle"></div>
          </div>
          <p className="auth-wrapper__loading-text">Verificando autenticación...</p>
        </div>
      </div>
    );
  }

  // Si no está autenticado
  if (!isAuthenticated) {
    // Si se debe mostrar la página de login
    if (showLoginPage) {
      return (
        <>
          {authMode === 'login' ? (
            <LoginPage
              onSwitchToRegister={() => setAuthMode('register')}
              className="auth-wrapper__login"
            />
          ) : (
            <RegisterPage
              onSwitchToLogin={() => setAuthMode('login')}
              className="auth-wrapper__register"
            />
          )}
        </>
      );
    }
    
    // Si se proporciona un fallback personalizado
    if (fallback) {
      return fallback;
    }
    
    // Fallback por defecto
    return (
      <div className={`auth-wrapper ${className}`}>
        <div className="auth-wrapper__unauthorized">
          <div className="auth-wrapper__unauthorized-icon">🔒</div>
          <h2 className="auth-wrapper__unauthorized-title">
            Acceso Restringido
          </h2>
          <p className="auth-wrapper__unauthorized-message">
            Necesitas iniciar sesión para acceder a esta página
          </p>
          <button
            className="auth-wrapper__unauthorized-button"
            onClick={() => {
              // Aquí podrías implementar navegación programática
              window.location.href = '/login';
            }}
          >
            Ir al Login
          </button>
        </div>
      </div>
    );
  }

  // Si está autenticado, mostrar el contenido protegido
  return (
    <div className={`auth-wrapper ${className}`}>
      {/* Header con información del usuario */}
      <div className="auth-wrapper__header">
        <div className="auth-wrapper__user-info">
          <span className="auth-wrapper__user-avatar">
            {user?.name?.charAt(0) || 'U'}
          </span>
          <span className="auth-wrapper__user-name">
            Bienvenido, {user?.name || 'Usuario'}
          </span>
        </div>
        <button
          className="auth-wrapper__logout-btn"
          onClick={async () => {
            try {
              await logout();
            } catch (error) {
              console.error('Error en logout:', error);
            }
          }}
        >
          Cerrar Sesión
        </button>
      </div>

      {/* Contenido principal */}
      <div className="auth-wrapper__content">
        {children}
      </div>
    </div>
  );
};

export default AuthWrapper; 