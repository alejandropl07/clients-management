import React from 'react';
import { useHistory, Link } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
} from '@material-ui/core';
import { authService } from '../../services/api';
import { useSnackbar } from 'notistack';
import { ROUTES } from '../../constants/routes';
import { useForm } from '../../hooks/useForm';
import { validateEmail, validatePassword } from '../../utils/validation';

const INITIAL_VALUES = { username: '', email: '', password: '' };

const validateRegistro = (values) => {
  const errors = {};
  if (!values.username?.trim()) {
    errors.username = 'El nombre de usuario es requerido';
  }
  if (!values.email?.trim()) {
    errors.email = 'El correo electrónico es requerido';
  } else if (!validateEmail(values.email)) {
    errors.email = 'Ingrese un correo electrónico válido';
  }
  if (!values.password) {
    errors.password = 'La contraseña es requerida';
  } else {
    const passwordError = validatePassword(values.password);
    if (passwordError) errors.password = passwordError;
  }
  return errors;
};

const Registro = () => {
  const history = useHistory();
  const { enqueueSnackbar } = useSnackbar();
  const { formData, errors, handleChange, validateForm } = useForm(
    INITIAL_VALUES,
    validateRegistro
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await authService.register(
        formData.username,
        formData.email,
        formData.password
      );
      enqueueSnackbar('Usuario creado correctamente', { variant: 'success' });
      history.push(ROUTES.LOGIN);
    } catch (error) {
      enqueueSnackbar(
        error.response?.data?.message || 'Error al registrar usuario',
        { variant: 'error' }
      );
    }
  };

  return (
    <Box
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={3} style={{ padding: 40, backgroundColor: '#fafafa' }}>
          <Typography
            variant="h5"
            style={{ marginBottom: 30, color: '#424242', textAlign: 'center' }}
          >
            Registro
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Nombre Usuario *"
              name="username"
              value={formData.username}
              onChange={handleChange}
              error={!!errors.username}
              helperText={errors.username}
              margin="normal"
              variant="outlined"
            />
            <TextField
              fullWidth
              label="Dirección de correo *"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              margin="normal"
              variant="outlined"
            />
            <TextField
              fullWidth
              label="Contraseña *"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              margin="normal"
              variant="outlined"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              style={{
                marginTop: 30,
                padding: 12,
                textTransform: 'uppercase',
                fontWeight: 'bold',
              }}
            >
              REGISTRARME
            </Button>
            <Box textAlign="center" marginTop={2}>
              <Link
                to={ROUTES.LOGIN}
                style={{ textDecoration: 'none', color: '#1976d2' }}
              >
                ¿Ya tiene una cuenta? Inicie sesión
              </Link>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default Registro;
