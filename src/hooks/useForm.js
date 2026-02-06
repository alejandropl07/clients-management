import { useState, useCallback } from 'react';

/**
 * Custom hook para manejo de formularios con validación
 * @param {Object} initialValues - Valores iniciales del formulario
 * @param {Function} validate - Función de validación (values) => errors
 * @returns {Object} formData, errors, handleChange, setFormData, validateForm, resetForm
 */
export const useForm = (initialValues, validate) => {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const valueToUse = type === 'checkbox' ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: valueToUse }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = validate ? validate(formData) : {};
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, validate]);

  const resetForm = useCallback(
    (newValues) => {
      setFormData(newValues || initialValues);
      setErrors({});
    },
    [] // eslint-disable-line react-hooks/exhaustive-deps -- initialValues stable for typical reset usage
  );

  return {
    formData,
    setFormData,
    errors,
    setErrors,
    handleChange,
    validateForm,
    resetForm,
  };
};
