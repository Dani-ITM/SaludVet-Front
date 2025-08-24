// Configuración centralizada de imágenes
// Este archivo centraliza todas las rutas de imágenes para facilitar el mantenimiento

// Logos
export const LOGOS = {
  PRIMARY: require('./logos/saludvet-logo.png'),
  DARK: require('./logos/saludvet-logo-dark.png'),
  LIGHT: require('./logos/saludvet-logo-light.png'),
  FAVICON: require('./logos/saludvet-favicon.ico')
};

// Iconos
export const ICONS = {
  USER: '/src/assets/images/icons/user.svg',
  LOCK: '/src/assets/images/icons/lock.svg',
  EMAIL: '/src/assets/images/icons/email.svg',
  EYE: '/src/assets/images/icons/eye.svg',
  EYE_OFF: '/src/assets/images/icons/eye-off.svg'
};

// Fondos
export const BACKGROUNDS = {
  HERO: '/src/assets/images/backgrounds/hero-bg.jpg',
  LOGIN: '/src/assets/images/backgrounds/login-bg.jpg',
  DASHBOARD: '/src/assets/images/backgrounds/dashboard-bg.jpg'
};

// Imágenes de UI
export const UI = {
  PLACEHOLDER: '/src/assets/images/ui/placeholder.jpg',
  AVATAR_DEFAULT: '/src/assets/images/ui/default-avatar.png'
};

// Función helper para obtener la ruta completa de una imagen
export const getImagePath = (path) => {
  // En desarrollo, usar la ruta relativa
  if (process.env.NODE_ENV === 'development') {
    return path;
  }
  
  // En producción, usar la ruta desde la carpeta public
  return path.replace('/src/assets', '');
};

// Función para importar imágenes dinámicamente (útil para webpack)
export const importImage = async (path) => {
  try {
    const module = await import(path);
    return module.default;
  } catch (error) {
    console.error(`Error importing image: ${path}`, error);
    return null;
  }
}; 