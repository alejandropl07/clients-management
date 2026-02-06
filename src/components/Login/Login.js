import React, { useState, useEffect } from 'react';
import { useHistory, Link } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Typography,
  Box,
  InputAdornment,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@material-ui/core';
import { Visibility, VisibilityOff } from '@material-ui/icons';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/api';
import { useSnackbar } from 'notistack';
import { ROUTES } from '../../constants/routes';
import { useForm } from '../../hooks/useForm';

const INITIAL_VALUES = { username: '', password: '', rememberMe: false };

const validateLogin = (values) => {
  const errors = {};
  if (!values.username?.trim()) errors.username = 'El usuario es requerido';
  if (!values.password) errors.password = 'La contraseña es requerida';
  return errors;
};

const Login = () => {
  const history = useHistory();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { login, user } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const [showPassword, setShowPassword] = useState(false);
  const { formData, setFormData, errors, handleChange, validateForm } = useForm(
    INITIAL_VALUES,
    validateLogin
  );

  useEffect(() => {
    if (user) {
      history.push(ROUTES.HOME);
      return;
    }
    const rememberedUsername = localStorage.getItem('rememberUsername');
    if (rememberedUsername) {
      setFormData((prev) => ({
        ...prev,
        username: rememberedUsername,
        rememberMe: true,
      }));
    }
  }, [user, history, setFormData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await authService.login(
        formData.username,
        formData.password
      );
      login(response.token, response.userid, response.username);

      if (formData.rememberMe) {
        localStorage.setItem('rememberUsername', formData.username);
      } else {
        localStorage.removeItem('rememberUsername');
      }

      enqueueSnackbar('Inicio de sesión exitoso', { variant: 'success' });
      history.push(ROUTES.HOME);
    } catch (error) {
      enqueueSnackbar(
        error.response?.data?.message ||
          'Error al iniciar sesión. Verifique sus credenciales.',
        { variant: 'error' }
      );
    }
  };

  const paperPadding = isMobile ? 24 : 40;
  const titleMarginBottom = isMobile ? 24 : 30;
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
            Iniciar Sesión
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Usuario *"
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
              label="Contraseña *"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              margin="normal"
              variant="outlined"
              size={isMobile ? 'medium' : undefined}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                      aria-label={
                        showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                      }
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  name="rememberMe"
                  color="primary"
                />
              }
              label="Recuérdame"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              style={{
                marginTop: 20,
                marginBottom: 20,
                padding: buttonPadding,
                backgroundColor: isMobile ? undefined : '#1976d2',
                textTransform: 'uppercase',
                fontWeight: 'bold',
              }}
            >
              INICIAR SESIÓN
            </Button>
            <Box textAlign="left">
              <Typography variant="body2" style={{ color: '#1976d2' }}>
                ¿No tiene una cuenta?{' '}
                <Link
                  to={ROUTES.REGISTRO}
                  style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 500 }}
                >
                  Regístrese
                </Link>
              </Typography>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;
