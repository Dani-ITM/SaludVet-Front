// Funciones de validación reutilizables

/**
 * Valida si un email tiene un formato válido
 * @param {string} email - El email a validar
 * @returns {boolean} - true si es válido, false si no
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valida si una contraseña cumple con los requisitos de seguridad
 * @param {string} password - La contraseña a validar
 * @returns {object} - Objeto con isValid y errors
 */
export const validatePassword = (password) => {
  const errors = [];
  
  if (password.length < 8) {
    errors.push('La contraseña debe tener al menos 8 caracteres');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('La contraseña debe contener al menos una mayúscula');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('La contraseña debe contener al menos una minúscula');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('La contraseña debe contener al menos un número');
  }
  
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('La contraseña debe contener al menos un carácter especial');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Valida si un campo está vacío
 * @param {string} value - El valor a validar
 * @returns {boolean} - true si está vacío, false si no
 */
export const isEmpty = (value) => {
  return !value || value.trim().length === 0;
};

/**
 * Valida nombres y apellidos (solo letras y espacios)
 * @param {string} name - El nombre a validar
 * @returns {boolean} - true si es válido, false si no
 */
export const isValidName = (name) => {
  const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  return nameRegex.test(name) && name.trim().length >= 2;
};

/**
 * Valida número de identificación según el tipo
 * @param {string} identificationNumber - El número de identificación
 * @param {string} identificationType - El tipo de identificación
 * @returns {boolean} - true si es válido, false si no
 */
export const isValidIdentification = (identificationNumber, identificationType) => {
  if (!identificationNumber || identificationNumber.trim().length === 0) {
    return false;
  }

  const number = identificationNumber.trim();
  
  switch (identificationType) {
    case 'cedula':
      // Cédula colombiana: 8-10 dígitos
      return /^\d{8,10}$/.test(number);
    
    case 'ti':
      // Tarjeta de identidad: 10-11 dígitos
      return /^\d{10,11}$/.test(number);
    
    case 'cedula_extranjeria':
      // Cédula de extranjería: 7-12 dígitos
      return /^\d{7,12}$/.test(number);
    
    case 'pasaporte':
      // Pasaporte: 6-9 caracteres alfanuméricos
      return /^[A-Z0-9]{6,9}$/.test(number.toUpperCase());
    
    default:
      return false;
  }
};

/**
 * Valida número de teléfono celular colombiano
 * @param {string} phone - El número de teléfono
 * @returns {boolean} - true si es válido, false si no
 */
export const isValidPhone = (phone) => {
  // Formato: +57 3XX XXX XXXX o 3XX XXX XXXX
  const phoneRegex = /^(\+57\s?)?3\d{2}\s?\d{3}\s?\d{4}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

/**
 * Formatea un número de teléfono para mostrar
 * @param {string} phone - El número de teléfono
 * @returns {string} - El número formateado
 */
export const formatPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.startsWith('57')) {
    const number = cleaned.substring(2);
    return `+57 ${number.substring(0, 3)} ${number.substring(3, 6)} ${number.substring(6, 10)}`;
  }
  
  if (cleaned.length === 10) {
    return `${cleaned.substring(0, 3)} ${cleaned.substring(3, 6)} ${cleaned.substring(6, 10)}`;
  }
  
  return phone;
};

/**
 * Valida que el rol sea válido
 * @param {string} role - El rol a validar
 * @returns {boolean} - true si es válido, false si no
 */
export const isValidRole = (role) => {
  return ['veterinaria', 'propietario'].includes(role);
}; 