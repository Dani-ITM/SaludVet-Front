import React from 'react';
import { mockUsers } from '../utils/mockData';
import { useAuth } from '../features/auth/hooks/useAuth';
import Button from './Button';
import './RegisteredUsersInfo.css';

/**
 * Componente para mostrar información de usuarios registrados en modo desarrollo
 * Solo se muestra cuando REACT_APP_SHOW_USERS_INFO=true
 */
const RegisteredUsersInfo = () => {
  const { deleteUser } = useAuth();
  
  // Solo mostrar en modo desarrollo
  if (process.env.NODE_ENV !== 'development' && process.env.REACT_APP_SHOW_USERS_INFO !== 'true') {
    return null;
  }

  // Manejar eliminación de usuario
  const handleDeleteUser = (userId, userName) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar al usuario "${userName}"?`)) {
      const success = deleteUser(userId);
      if (success) {
        console.log(`Usuario ${userName} eliminado correctamente`);
      } else {
        console.error('Error al eliminar usuario');
      }
    }
  };

  // Manejar eliminación de todos los usuarios
  const handleDeleteAllUsers = () => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar todos los usuarios (${mockUsers.length})?`)) {
      let deletedCount = 0;
      mockUsers.forEach(user => {
        const success = deleteUser(user.id);
        if (success) deletedCount++;
      });
      console.log(`${deletedCount} usuarios eliminados correctamente`);
    }
  };

  return (
    <div className="registered-users-info">
      <div className="registered-users-info__header">
        <h3 className="registered-users-info__title">👥 Usuarios Registrados (Modo Desarrollo)</h3>
        <p className="registered-users-info__subtitle">
          Puedes usar estas credenciales para hacer login o registrar nuevos usuarios
        </p>
      </div>
      
             <div className="registered-users-info__users">
         {mockUsers.length === 0 ? (
           <div className="registered-users-info__empty">
             <div className="registered-users-info__empty-icon">👤</div>
             <h4 className="registered-users-info__empty-title">No hay usuarios registrados</h4>
             <p className="registered-users-info__empty-text">
               Registra tu primer usuario usando el formulario de arriba. 
               Una vez registrado, podrás hacer login con esas credenciales.
             </p>
           </div>
         ) : (
           mockUsers.map((user, index) => (
             <div key={user.id} className="registered-users-info__user">
               <div className="registered-users-info__user-header">
                 <span className="registered-users-info__user-avatar">
                   {user.name.charAt(0)}
                 </span>
                 <div className="registered-users-info__user-details">
                   <h4 className="registered-users-info__user-name">{user.name}</h4>
                   <p className="registered-users-info__user-email">{user.email}</p>
                   <span className={`registered-users-info__user-role registered-users-info__user-role--${user.role}`}>
                     {user.role === 'admin' ? 'Administrador' : 'Usuario'}
                   </span>
                 </div>
               </div>
               
               <div className="registered-users-info__credentials">
                 <div className="registered-users-info__credential">
                   <strong>Contraseña:</strong> {user.password}
                 </div>
                 <div className="registered-users-info__credential">
                   <strong>Identificación:</strong> {user.identificationType} - {user.identificationNumber}
                 </div>
                 <div className="registered-users-info__credential">
                   <strong>Teléfono:</strong> {user.phone}
                 </div>
                 
                 {/* Botón de eliminar */}
                 <div className="registered-users-info__actions">
                   <Button
                     type="button"
                     variant="danger"
                     size="small"
                     onClick={() => handleDeleteUser(user.id, user.name)}
                     className="registered-users-info__delete-btn"
                   >
                     🗑️ Eliminar Usuario
                   </Button>
                 </div>
               </div>
             </div>
           ))
         )}
       </div>
      
             <div className="registered-users-info__footer">
         <p className="registered-users-info__note">
           💡 <strong>Consejo:</strong> Registra un nuevo usuario y luego usa esas credenciales para hacer login.
           Los nuevos usuarios se agregarán automáticamente a esta lista.
         </p>
         
         {/* Botón para eliminar todos los usuarios */}
         {mockUsers.length > 0 && (
           <div className="registered-users-info__bulk-actions">
             <Button
               type="button"
               variant="danger"
               size="medium"
               onClick={handleDeleteAllUsers}
               className="registered-users-info__delete-all-btn"
             >
               🗑️ Eliminar Todos los Usuarios
             </Button>
           </div>
         )}
       </div>
    </div>
  );
};

export default RegisteredUsersInfo;
