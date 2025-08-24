import React, { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import RegisterForm from '../components/RegisterForm';
import CredentialsInfo from '../../../components/CredentialsInfo';
import RegisteredUsersInfo from '../../../components/RegisteredUsersInfo';
import './RegisterPage.css';

/**
 * Página de registro
 * Orquesta el formulario de registro y maneja la navegación post-registro
 */
const RegisterPage = ({ onSwitchToLogin, className = '' }) => {
  const { isAuthenticated, user, isLoading, status } = useAuth();
  const [storedToken] = useLocalStorage('authToken', null);

  // Solo mostrar loading si está verificando la sesión inicial
  // No mostrar loading durante el registro
  if (isLoading && status === 'loading' && !isAuthenticated && !storedToken) {
    return (
      <div className={`register-page ${className}`}>
        <div className="register-page__loading">
          <div className="register-page__spinner">
            <div className="register-page__spinner-circle"></div>
          </div>
          <p className="register-page__loading-text">Verificando sesión...</p>
        </div>
      </div>
    );
  }

  // Si ya está autenticado, no mostrar nada (se redirigirá)
  if (isAuthenticated) {
    return null;
  }

  return (
    <div className={`register-page ${className}`}>
      {/* Componente de información de credenciales */}
      <CredentialsInfo />
      
      <div className="register-page__container">
        <div className="register-page__content">
          {/* Formulario de registro */}
          <RegisterForm
            onSwitchToLogin={onSwitchToLogin}
            className="register-page__form"
          />

          {/* Información adicional */}
          <div className="register-page__info">
            <p className="register-page__info-text">
              Al registrarte, aceptas nuestros{' '}
              <a href="/terms" className="register-page__info-link">
                Términos de Servicio
              </a>{' '}
              y{' '}
              <a href="/privacy" className="register-page__info-link">
                Política de Privacidad
              </a>
            </p>
          </div>
          
          {/* Información de usuarios registrados (solo en desarrollo) */}
          <RegisteredUsersInfo />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
