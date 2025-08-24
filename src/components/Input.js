import React, { useState } from 'react';
import './Input.css';

/**
 * Componente Input reutilizable
 * @param {Object} props - Propiedades del componente
 * @param {string} props.type - Tipo del input (text, email, password, etc.)
 * @param {string} props.label - Etiqueta del campo
 * @param {string} props.placeholder - Placeholder del campo
 * @param {string} props.value - Valor del campo
 * @param {Function} props.onChange - Función que se ejecuta al cambiar el valor
 * @param {Function} props.onBlur - Función que se ejecuta al perder el foco
 * @param {string} props.error - Mensaje de error
 * @param {boolean} props.required - Si el campo es requerido
 * @param {boolean} props.disabled - Si el campo está deshabilitado
 * @param {string} props.className - Clases CSS adicionales
 * @param {Object} props.inputProps - Propiedades adicionales para el input
 */
const Input = ({
  type = 'text',
  label,
  placeholder,
  value = '',
  onChange,
  onBlur,
  error,
  required = false,
  disabled = false,
  className = '',
  inputProps = {},
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(!!value);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setHasValue(!!newValue);
    if (onChange) {
      onChange(e);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    if (onBlur) {
      onBlur(e);
    }
  };

  const inputClasses = [
    'input',
    isFocused && 'input--focused',
    hasValue && 'input--has-value',
    error && 'input--error',
    disabled && 'input--disabled',
    className
  ].filter(Boolean).join(' ');

  const inputId = `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="input-wrapper">
      {label && (
        <label htmlFor={inputId} className="input__label">
          {label}
          {required && <span className="input__required">*</span>}
        </label>
      )}
      
      <div className="input__container">
        <input
          id={inputId}
          type={type}
          className={inputClasses}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required={required}
          disabled={disabled}
          {...inputProps}
          {...props}
        />
        
        {type === 'password' && (
          <button
            type="button"
            className="input__toggle-password"
            onClick={() => {
              const input = document.getElementById(inputId);
              if (input.type === 'password') {
                input.type = 'text';
              } else {
                input.type = 'password';
              }
            }}
            tabIndex={-1}
          >
            👁️
          </button>
        )}
      </div>
      
      {error && (
        <div className="input__error" role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default Input; 