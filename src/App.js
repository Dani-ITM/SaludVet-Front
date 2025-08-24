import React from 'react';
import { AuthProvider } from './features/auth/context/AuthContext';
import { useAuth } from './features/auth/hooks/useAuth';
import AuthWrapper from './features/auth/components/AuthWrapper';
import './App.css';

// Componente Dashboard que usa el hook useAuth
const Dashboard = () => {
  const { user } = useAuth();
  
  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <h1>Dashboard</h1>
        <p>Bienvenido a tu aplicación</p>
      </div>
      
      <div className="dashboard__content">
        <div className="dashboard__card">
          <h3>Información del Usuario</h3>
          <p><strong>Nombre:</strong> {user?.name || 'N/A'}</p>
          <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
          <p><strong>ID:</strong> {user?.id || 'N/A'}</p>
        </div>
        
        <div className="dashboard__card">
          <h3>Acciones</h3>
          <p>El logout se maneja desde el header del AuthWrapper</p>
        </div>
      </div>
    </div>
  );
};

// Componente principal que envuelve todo con el AuthProvider
function App() {
  return (
    <AuthProvider>
      <div className="App">
        <AuthWrapper>
          <Dashboard />
        </AuthWrapper>
      </div>
    </AuthProvider>
  );
}

export default App;
