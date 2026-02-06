/**
 * Utilidades de validación reutilizables
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (email) => EMAIL_REGEX.test(email);

export const validatePassword = (password) => {
  if (password.length < 8 || password.length > 20) {
    return 'La contraseña debe tener entre 8 y 20 caracteres';
  }
  if (!/\d/.test(password)) {
    return 'La contraseña debe contener al menos un número';
  }
  if (!/[A-Z]/.test(password)) {
    return 'La contraseña debe contener al menos una mayúscula';
  }
  if (!/[a-z]/.test(password)) {
    return 'La contraseña debe contener al menos una minúscula';
  }
  return '';
};

export const createFieldValidator = (rules) => (values) => {
  const errors = {};
  Object.entries(rules).forEach(([field, validators]) => {
    const value = values[field];
    for (const validator of validators) {
      const error = validator(value, values);
      if (error) {
        errors[field] = error;
        break;
      }
    }
  });
  return errors;
};
