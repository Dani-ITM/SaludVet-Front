import React from 'react';

const SimplePopup = ({ isVisible, onClose, title, message, userData }) => {
  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '12px',
        maxWidth: '400px',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#059669', marginBottom: '1rem' }}>{title}</h2>
        <p style={{ marginBottom: '1.5rem' }}>{message}</p>
        
        {userData && (
          <div style={{
            background: '#f8fafc',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1.5rem',
            textAlign: 'left'
          }}>
            <h4>Credenciales:</h4>
            <p><strong>Email:</strong> {userData.email}</p>
            <p><strong>Contraseña:</strong> {userData.password}</p>
          </div>
        )}
        
        <button
          onClick={onClose}
          style={{
            background: '#2563eb',
            color: 'white',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Entendido
        </button>
      </div>
    </div>
  );
};

export default SimplePopup;
