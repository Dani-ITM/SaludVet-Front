// Datos mock para simular la autenticación sin backend

// Usuarios de prueba (estos se pueden usar para login)
export const mockUsers = [
  // Lista vacía - los usuarios se agregarán dinámicamente al registrarse
];

// Simular delay de red
export const simulateNetworkDelay = (ms = 1000) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Generar token JWT simulado
export const generateMockToken = (user) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({
    userId: user.id,
    email: user.email,
    role: user.role,
    exp: Date.now() + (24 * 60 * 60 * 1000) // 24 horas
  }));
  const signature = btoa('mock-signature');
  
  return `${header}.${payload}.${signature}`;
};

// Obtener el siguiente ID disponible
export const getNextUserId = () => {
  const maxId = Math.max(...mockUsers.map(user => user.id), 0);
  return maxId + 1;
};

// Validar credenciales mock
export const validateMockCredentials = (email, password) => {
  const user = mockUsers.find(u => 
    u.email.toLowerCase() === email.toLowerCase() && 
    u.password === password
  );
  
  if (user) {
    // Crear copia del usuario sin la contraseña
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  
  return null;
};

// Verificar si un email ya existe
export const isEmailAlreadyRegistered = (email) => {
  return mockUsers.some(user => 
    user.email.toLowerCase() === email.toLowerCase()
  );
};

// Eliminar un usuario por ID
export const removeUserById = (userId) => {
  const userIndex = mockUsers.findIndex(user => user.id === userId);
  if (userIndex !== -1) {
    mockUsers.splice(userIndex, 1);
    return true;
  }
  return false;
}; 