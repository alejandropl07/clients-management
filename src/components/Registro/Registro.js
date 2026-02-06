import React from 'react';
import { useHistory, Link } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  useTheme,
  useMediaQuery,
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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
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

  const paperPadding = isMobile ? 24 : 40;
  const titleMarginBottom = isMobile ? 24 : 30;
  const buttonMarginTop = isMobile ? 24 : 30;
  const buttonPadding = isMobile ? 14 : 12;

  return (
    <Box
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        padding: isMobile ? 16 : 0,
        boxSizing: 'border-box',
      }}
    >
      <Container maxWidth="sm" disableGutters={isMobile} style={isMobile ? { width: '100%' } : undefined}>
        <Paper
          elevation={3}
          style={{
            padding: paperPadding,
            backgroundColor: '#fafafa',
            ...(isMobile && { width: '100%', maxWidth: '100%' }),
          }}
        >
          <Typography
            variant="h5"
            style={{
              marginBottom: titleMarginBottom,
              color: '#424242',
              textAlign: 'center',
              fontSize: isMobile ? 20 : 24,
            }}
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
              size={isMobile ? 'medium' : undefined}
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
              size={isMobile ? 'medium' : undefined}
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
              size={isMobile ? 'medium' : undefined}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              style={{
                marginTop: buttonMarginTop,
                padding: buttonPadding,
                background: isMobile ? undefined : 'linear-gradient(45deg, #42a5f5 30%, #1976d2 90%)',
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
