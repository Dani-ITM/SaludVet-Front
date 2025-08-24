import React, { useState } from 'react';
import { mockUsers } from '../utils/mockData';
import './CredentialsInfo.css';

/**
 * Componente que muestra las credenciales de prueba disponibles
 */
const CredentialsInfo = ({ className = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className={`credentials-info ${className}`}>
      <button
        className="credentials-info__toggle"
        onClick={toggleExpanded}
        aria-expanded={isExpanded}
      >
        🔑 {isExpanded ? 'Ocultar' : 'Mostrar'} Credenciales de Prueba
      </button>
      
      {isExpanded && (
        <div className="credentials-info__content">
          <h4 className="credentials-info__title">
            Usuarios de Prueba Disponibles:
          </h4>
          
          <div className="credentials-info__users">
            {mockUsers.map((user) => (
              <div key={user.id} className="credentials-info__user">
                <div className="credentials-info__user-header">
                  <span className="credentials-info__user-role">
                    {user.role === 'admin' ? '👑 Admin' : '👤 Usuario'}
                  </span>
                  <span className="credentials-info__user-name">{user.name}</span>
                </div>
                
                <div className="credentials-info__credentials">
                  <div className="credentials-info__credential">
                    <span className="credentials-info__label">Email:</span>
                    <code className="credentials-info__value">{user.email}</code>
                  </div>
                  
                  <div className="credentials-info__credential">
                    <span className="credentials-info__label">Contraseña:</span>
                    <code className="credentials-info__value">{user.password}</code>
                  </div>
                </div>
                
                <button
                  className="credentials-info__copy-btn"
                  onClick={(event) => {
                    navigator.clipboard.writeText(`${user.email}\n${user.password}`);
                    // Mostrar feedback
                    const btn = event.target;
                    const originalText = btn.textContent;
                    btn.textContent = '✅ Copiado!';
                    btn.disabled = true;
                    setTimeout(() => {
                      btn.textContent = originalText;
                      btn.disabled = false;
                    }, 2000);
                  }}
                >
                  📋 Copiar
                </button>
              </div>
            ))}
          </div>
          
          <div className="credentials-info__note">
            <p>
              <strong>Nota:</strong> Estas son credenciales de prueba. 
              El sistema está funcionando en modo MOCK (sin backend real).
            </p>
            <p>
              Para deshabilitar el modo MOCK, crea un archivo <code>.env</code> 
              con <code>REACT_APP_USE_MOCK=false</code>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CredentialsInfo; 