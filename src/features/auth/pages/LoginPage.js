import React, { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import LoginForm from '../components/LoginForm';
import CredentialsInfo from '../../../components/CredentialsInfo';
import './LoginPage.css';

// Importar el logo directamente
import SaludVetLogo from '../../../assets/images/logos/saludvet-logo.png';

/**
 * Página de login
 * Orquesta el formulario de login y maneja la navegación post-login
 */
const LoginPage = ({ onSwitchToRegister, className = '' }) => {
  const { isAuthenticated, user, isLoading } = useAuth();

  // Si está cargando, mostrar loading
  if (isLoading) {
    return (
      <div className={`login-page ${className}`}>
        <div className="login-page__loading">
          <div className="login-page__spinner">
            <div className="login-page__spinner-circle"></div>
          </div>
          <p className="login-page__loading-text">Verificando sesión...</p>
        </div>
      </div>
    );
  }

  // Si ya está autenticado, no mostrar nada (se redirigirá)
  if (isAuthenticated) {
    return null;
  }

  return (
    <div className={`login-page ${className}`}>
      {/* Componente de información de credenciales */}
      <CredentialsInfo />
      
      <div className="login-page__container">
        <div className="login-page__content">
          {/* Logo o branding */}
          <div className="login-page__brand">
            <div className="login-page__logo">
              <img 
                src={SaludVetLogo} 
                alt="SaludVet+ Logo" 
                className="login-page__logo-img"
              />
            </div>
            <h1 className="login-page__app-name">SaludVet+</h1>
          </div>

          {/* Formulario de login */}
          <LoginForm
            onSwitchToRegister={onSwitchToRegister}
            className="login-page__form"
          />

          {/* Información adicional */}
          <div className="login-page__info">
            <p className="login-page__info-text">
              Al iniciar sesión, aceptas nuestros{' '}
              <a href="/terms" className="login-page__info-link">
                Términos de Servicio
              </a>{' '}
              y{' '}
              <a href="/privacy" className="login-page__info-link">
                Política de Privacidad
              </a>
            </p>
          </div>
        </div>

        {/* Sidebar con información específica de SaludVet+ */}
        <div className="login-page__sidebar">
          <div className="login-page__sidebar-content">
            <h2 className="login-page__sidebar-title">
              Tu compañero, nuestra prioridad
            </h2>
            <p className="login-page__sidebar-description">
              Gestiona la salud de tus mascotas de forma fácil y segura
            </p>
            
            {/* Características destacadas de SaludVet+ */}
            <div className="login-page__features">
              <div className="login-page__feature">
                <span className="login-page__feature-icon">🐾</span>
                <span className="login-page__feature-text">Historial médico completo</span>
              </div>
              <div className="login-page__feature">
                <span className="login-page__feature-icon">💊</span>
                <span className="login-page__feature-text">Control de medicamentos</span>
              </div>
              <div className="login-page__feature">
                <span className="login-page__feature-icon">📅</span>
                <span className="login-page__feature-text">Recordatorios de vacunas</span>
              </div>
              <div className="login-page__feature">
                <span className="login-page__feature-icon">🏥</span>
                <span className="login-page__feature-text">Citas veterinarias</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage; 