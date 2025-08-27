import React, { useEffect } from 'react';
import Button from './Button';
import './SuccessPopup.css';

/**
 * Componente de popup de éxito
 * Se muestra cuando una operación se completa exitosamente
 */
const SuccessPopup = ({ 
  isVisible, 
  onClose, 
  title = '¡Éxito!', 
  message = 'Operación completada exitosamente',
  showCredentials = false,
  credentials = {},
  onAction,
  actionText = 'Continuar'
}) => {
  // Cerrar popup con ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isVisible) {
        onClose();
      }
    };

    if (isVisible) {
      document.addEventListener('keydown', handleEsc);
      // Prevenir scroll del body
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isVisible, onClose]);

  // Cerrar popup al hacer clic fuera
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isVisible) return null;

  return (
    <div className="success-popup__backdrop" onClick={handleBackdropClick}>
      <div className="success-popup__container">
        <div className="success-popup__content">
          {/* Icono de éxito */}
          <div className="success-popup__icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" 
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Título */}
          <h2 className="success-popup__title">{title}</h2>

          {/* Mensaje */}
          <p className="success-popup__message">{message}</p>

          {/* Credenciales (opcional) */}
          {showCredentials && credentials && (
            <div className="success-popup__credentials">
              <h4 className="success-popup__credentials-title">Tus credenciales:</h4>
              <div className="success-popup__credentials-grid">
                <div className="success-popup__credential-item">
                  <span className="success-popup__credential-label">Email:</span>
                  <span className="success-popup__credential-value">{credentials.email}</span>
                </div>
                <div className="success-popup__credential-item">
                  <span className="success-popup__credential-label">Contraseña:</span>
                  <span className="success-popup__credential-value">{credentials.password}</span>
                </div>
              </div>
              <p className="success-popup__credentials-note">
                Guarda estas credenciales en un lugar seguro
              </p>
            </div>
          )}

          {/* Botones de acción */}
          <div className="success-popup__actions">
            {onAction ? (
              <Button
                type="button"
                variant="primary"
                size="large"
                onClick={onAction}
                className="success-popup__action-btn"
              >
                {actionText}
              </Button>
            ) : (
              <Button
                type="button"
                variant="primary"
                size="large"
                onClick={onClose}
                className="success-popup__action-btn"
              >
                Entendido
              </Button>
            )}
          </div>

          {/* Botón de cerrar */}
          <button
            type="button"
            className="success-popup__close-btn"
            onClick={onClose}
            aria-label="Cerrar popup"
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" 
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessPopup;
