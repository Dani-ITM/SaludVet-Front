import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { 
  isValidEmail, 
  isEmpty, 
  validatePassword, 
  isValidName, 
  isValidIdentification, 
  isValidPhone, 
  isValidRole,
  formatPhone 
} from '../../../utils/validation';
import Input from '../../../components/Input';
import Button from '../../../components/Button';
import './RegisterForm.css';

/**
 * Componente del formulario de registro
 * Maneja la validación del lado del cliente y la lógica del formulario
 */
const RegisterForm = ({ onSwitchToLogin, className = '' }) => {
  const { register, error, isLoading, clearError } = useAuth();
  
  // Estado del formulario
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    identificationType: 'cedula',
    identificationNumber: '',
    role: 'propietario',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  
  // Estado de validación
  const [validationErrors, setValidationErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [passwordStrength, setPasswordStrength] = useState({
    isValid: false,
    errors: []
  });

  // Opciones para los selectores
  const identificationTypes = [
    { value: 'cedula', label: 'Cédula de Ciudadanía' },
    { value: 'ti', label: 'Tarjeta de Identidad' },
    { value: 'cedula_extranjeria', label: 'Cédula de Extranjería' },
    { value: 'pasaporte', label: 'Pasaporte' }
  ];

  const roles = [
    { value: 'veterinaria', label: 'Veterinaria' },
    { value: 'propietario', label: 'Propietario' }
  ];

  // Manejar cambios en los campos del formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    let processedValue = value;
    
    // Formatear teléfono automáticamente
    if (name === 'phone') {
      processedValue = formatPhone(value);
    }
    
    // Convertir identificación a mayúsculas si es pasaporte
    if (name === 'identificationNumber' && formData.identificationType === 'pasaporte') {
      processedValue = value.toUpperCase();
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));
    
    // Validar contraseña en tiempo real
    if (name === 'password') {
      const passwordValidation = validatePassword(value);
      setPasswordStrength(passwordValidation);
    }
    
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
      case 'firstName':
        if (isEmpty(value)) {
          error = 'Los nombres son requeridos';
        } else if (!isValidName(value)) {
          error = 'Los nombres solo pueden contener letras y espacios';
        }
        break;
        
      case 'lastName':
        if (isEmpty(value)) {
          error = 'Los apellidos son requeridos';
        } else if (!isValidName(value)) {
          error = 'Los apellidos solo pueden contener letras y espacios';
        }
        break;
        
      case 'identificationNumber':
        if (isEmpty(value)) {
          error = 'El número de identificación es requerido';
        } else if (!isValidIdentification(value, formData.identificationType)) {
          error = `El número de ${identificationTypes.find(t => t.value === formData.identificationType)?.label.toLowerCase()} no es válido`;
        }
        break;
        
      case 'email':
        if (isEmpty(value)) {
          error = 'El email es requerido';
        } else if (!isValidEmail(value)) {
          error = 'El email no tiene un formato válido';
        }
        break;
        
      case 'phone':
        if (isEmpty(value)) {
          error = 'El teléfono es requerido';
        } else if (!isValidPhone(value)) {
          error = 'El teléfono debe ser un número válido de Colombia (ej: 300 123 4567)';
        }
        break;
        
      case 'password':
        if (isEmpty(value)) {
          error = 'La contraseña es requerida';
        } else if (!passwordStrength.isValid) {
          error = passwordStrength.errors[0];
        }
        break;
        
      case 'confirmPassword':
        if (isEmpty(value)) {
          error = 'Confirma tu contraseña';
        } else if (value !== formData.password) {
          error = 'Las contraseñas no coinciden';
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

  // Estado para manejar el registro exitoso
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Marcar todos los campos como tocados
    setTouched({
      firstName: true,
      lastName: true,
      identificationNumber: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true
    });
    
    // Validar formulario
    if (!validateForm()) {
      return;
    }
    
    try {
      const userData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        identificationType: formData.identificationType,
        identificationNumber: formData.identificationNumber.trim(),
        role: formData.role,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password
      };
      
      const result = await register(userData);
      
      if (result.success) {
        // Mostrar mensaje de éxito y redirigir al login
        setRegisteredUser(userData);
        setRegistrationSuccess(true);
        
        // Limpiar el formulario
        setFormData({
          firstName: '',
          lastName: '',
          identificationType: 'cedula',
          identificationNumber: '',
          role: 'propietario',
          email: '',
          phone: '',
          password: '',
          confirmPassword: ''
        });
        setValidationErrors({});
        setTouched({});
        setPasswordStrength({ isValid: false, errors: [] });
      }
    } catch (error) {
      // El error ya se maneja en el hook useAuth
      console.error('Error en registro:', error);
    }
  };

  // Obtener error de un campo (validación local o error del servidor)
  const getFieldError = (fieldName) => {
    if (touched[fieldName] && validationErrors[fieldName]) {
      return validationErrors[fieldName];
    }
    return '';
  };

  // Renderizar indicador de fortaleza de contraseña
  const renderPasswordStrength = () => {
    if (!formData.password) return null;
    
    return (
      <div className="register-form__password-strength">
        <div className="register-form__strength-bar">
          <div 
            className={`register-form__strength-fill ${
              passwordStrength.isValid ? 'strong' : 
              passwordStrength.errors.length <= 2 ? 'medium' : 'weak'
            }`}
            style={{ 
              width: `${Math.max(0, 100 - (passwordStrength.errors.length * 20))}%` 
            }}
          />
        </div>
        <div className="register-form__strength-text">
          {passwordStrength.isValid ? 'Contraseña segura' : 
           passwordStrength.errors.length <= 2 ? 'Contraseña moderada' : 'Contraseña débil'}
        </div>
      </div>
    );
  };

  return (
    <div className={`register-form ${className}`}>
      <form onSubmit={handleSubmit} className="register-form__form" noValidate>
        {/* Nombres y Apellidos */}
        <div className="register-form__row">
          <Input
            type="text"
            name="firstName"
            label="Nombres"
            placeholder="Juan Carlos"
            value={formData.firstName}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            error={getFieldError('firstName')}
            required
            disabled={isLoading}
            className="register-form__field"
          />
          
          <Input
            type="text"
            name="lastName"
            label="Apellidos"
            placeholder="Pérez García"
            value={formData.lastName}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            error={getFieldError('lastName')}
            required
            disabled={isLoading}
            className="register-form__field"
          />
        </div>

        {/* Tipo y Número de Identificación */}
        <div className="register-form__row">
          <div className="register-form__field">
            <label className="register-form__label">Tipo de Identificación</label>
            <select
              name="identificationType"
              value={formData.identificationType}
              onChange={handleInputChange}
              disabled={isLoading}
              className="register-form__select"
            >
              {identificationTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          
          <Input
            type="text"
            name="identificationNumber"
            label="Número de Identificación"
            placeholder={
              formData.identificationType === 'pasaporte' ? 'AB123456' : '12345678'
            }
            value={formData.identificationNumber}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            error={getFieldError('identificationNumber')}
            required
            disabled={isLoading}
            className="register-form__field"
          />
        </div>

        {/* Rol */}
        <div className="register-form__field">
          <label className="register-form__label">Rol</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            disabled={isLoading}
            className="register-form__select"
          >
            {roles.map(role => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>
        </div>

        {/* Email y Teléfono */}
        <div className="register-form__row">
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
            className="register-form__field"
          />
          
          <Input
            type="tel"
            name="phone"
            label="Teléfono Celular"
            placeholder="300 123 4567"
            value={formData.phone}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            error={getFieldError('phone')}
            required
            disabled={isLoading}
            className="register-form__field"
          />
        </div>

        {/* Contraseña */}
        <Input
          type="password"
          name="password"
          label="Contraseña"
          placeholder="Tu contraseña segura"
          value={formData.password}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          error={getFieldError('password')}
          required
          disabled={isLoading}
        />
        
        {renderPasswordStrength()}

        {/* Confirmar Contraseña */}
        <Input
          type="password"
          name="confirmPassword"
          label="Confirmar Contraseña"
          placeholder="Repite tu contraseña"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          error={getFieldError('confirmPassword')}
          required
          disabled={isLoading}
        />

        {/* Error global del servidor */}
        {error && (
          <div className="register-form__error" role="alert">
            {error}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="large"
          loading={isLoading}
          disabled={isLoading}
          className="register-form__submit-btn"
        >
          {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
        </Button>
      </form>

      {/* Mensaje de éxito del registro */}
      {registrationSuccess && registeredUser && (
        <div className="register-form__success" role="alert">
          <div className="register-form__success-icon">✅</div>
          <div className="register-form__success-content">
            <h3 className="register-form__success-title">¡Registro Exitoso!</h3>
            <p className="register-form__success-message">
              Tu cuenta ha sido creada correctamente. Ahora puedes hacer login con tus credenciales.
            </p>
            <div className="register-form__success-credentials">
              <p><strong>Email:</strong> {registeredUser.email}</p>
              <p><strong>Contraseña:</strong> {registeredUser.password}</p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="medium"
              onClick={onSwitchToLogin}
              className="register-form__success-btn"
            >
              Ir al Login
            </Button>
          </div>
        </div>
      )}

      <div className="register-form__footer">
        <p className="register-form__footer-text">
          ¿Ya tienes una cuenta?{' '}
          <button
            type="button"
            className="register-form__link"
            onClick={onSwitchToLogin}
            disabled={isLoading}
          >
            Inicia sesión aquí
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
