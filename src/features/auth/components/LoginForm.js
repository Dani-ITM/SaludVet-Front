import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { isValidEmail, isEmpty } from '../../../utils/validation';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import './LoginForm.css';

/**
 * Componente del formulario de login
 * Maneja la validación del lado del cliente y la lógica del formulario
 */
const LoginForm = ({ onSwitchToRegister, className = '' }) => {
  const { login, error, isLoading, clearError } = useAuth();
  
  // Estado del formulario
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  // Estado de validación
  const [validationErrors, setValidationErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Manejar cambios en los campos del formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error de validación cuando el usuario empiece a escribir
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Limpiar error global cuando el usuario interactúe
    if (error) {
      clearError();
    }
  };

  // Manejar pérdida de foco en los campos
  const handleInputBlur = (e) => {
    const { name } = e.target;
    
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    
    // Validar campo cuando pierde el foco
    validateField(name, formData[name]);
  };

  // Validar un campo específico
  const validateField = (fieldName, value) => {
    let error = '';
    
    switch (fieldName) {
      case 'email':
        if (isEmpty(value)) {
          error = 'El email es requerido';
        } else if (!isValidEmail(value)) {
          error = 'El email no tiene un formato válido';
        }
        break;
        
      case 'password':
        if (isEmpty(value)) {
          error = 'La contraseña es requerida';
        }
        break;
        
      default:
        break;
    }
    
    setValidationErrors(prev => ({
      ...prev,
      [fieldName]: error
    }));
    
    return !error;
  };

  // Validar todo el formulario
  const validateForm = () => {
    const errors = {};
    
    Object.keys(formData).forEach(fieldName => {
      const isValid = validateField(fieldName, formData[fieldName]);
      if (!isValid) {
        errors[fieldName] = validationErrors[fieldName];
      }
    });
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Marcar todos los campos como tocados
    setTouched({
      email: true,
      password: true
    });
    
    // Validar formulario
    if (!validateForm()) {
      return;
    }
    
    try {
      await login(formData.email, formData.password);
      // El login exitoso se maneja automáticamente por el contexto
    } catch (error) {
      // El error ya se maneja en el hook useAuth
      console.error('Error en login:', error);
    }
  };

  // Obtener error de un campo (validación local o error del servidor)
  const getFieldError = (fieldName) => {
    if (touched[fieldName] && validationErrors[fieldName]) {
      return validationErrors[fieldName];
    }
    return '';
  };

  return (
    <div className={`login-form ${className}`}>
      <div className="login-form__header">
        <h2 className="login-form__title">Iniciar Sesión</h2>
        <p className="login-form__subtitle">
          Ingresa tus credenciales para acceder a tu cuenta
        </p>
      </div>

      <form onSubmit={handleSubmit} className="login-form__form" noValidate>
        <Input
          type="email"
          name="email"
          label="Email"
          placeholder="tu@email.com"
          value={formData.email}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          error={getFieldError('email')}
          required
          disabled={isLoading}
        />

        <Input
          type="password"
          name="password"
          label="Contraseña"
          placeholder="Tu contraseña"
          value={formData.password}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          error={getFieldError('password')}
          required
          disabled={isLoading}
        />

        {/* Error global del servidor */}
        {error && (
          <div className="login-form__error" role="alert">
            {error}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="large"
          loading={isLoading}
          disabled={isLoading}
          className="login-form__submit-btn"
        >
          {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        </Button>
      </form>

      <div className="login-form__footer">
        <p className="login-form__footer-text">
          ¿No tienes una cuenta?{' '}
          <button
            type="button"
            className="login-form__link"
            onClick={onSwitchToRegister}
            disabled={isLoading}
          >
            Regístrate aquí
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginForm; 