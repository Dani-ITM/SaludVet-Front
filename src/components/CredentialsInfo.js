import React, { useState } from 'react';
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
        ⚙️ {isExpanded ? 'Ocultar' : 'Mostrar'} Configuración del Backend
      </button>
      
      {isExpanded && (
        <div className="credentials-info__content">
          <h4 className="credentials-info__title">
            Configuración del Backend:
          </h4>
          

          
          <div className="credentials-info__note">
            <p>
              <strong>Nota:</strong> El sistema está configurado para conectarse al backend real.
            </p>
            <p>
              Para configurar la URL del backend, crea un archivo <code>.env</code> 
              con <code>REACT_APP_API_URL=http://tu-backend-url.com/api</code>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CredentialsInfo; 