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
} from '@material-ui/core';
import { Visibility, VisibilityOff } from '@material-ui/icons';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/api';
import { useSnackbar } from 'notistack';

const Login = () => {
  const history = useHistory();
  const { login, user } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      history.push('/home');
    }
    const rememberedUsername = localStorage.getItem('rememberUsername');
    if (rememberedUsername) {
      setFormData((prev) => ({
        ...prev,
        username: rememberedUsername,
        rememberMe: true,
      }));
    }
  }, [user, history]);

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'rememberMe' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = 'El usuario es requerido';
    }
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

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
      history.push('/home');
    } catch (error) {
      enqueueSnackbar(
        error.response?.data?.message ||
          'Error al iniciar sesión. Verifique sus credenciales.',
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
        <Typography
          variant="h4"
          style={{
            fontWeight: 'bold',
            fontStyle: 'italic',
            marginBottom: 20,
            color: '#424242',
          }}
        >
          Login
        </Typography>
        <Paper
          elevation={3}
          style={{
            padding: 40,
            backgroundColor: '#fafafa',
          }}
        >
          <Typography
            variant="h5"
            style={{ marginBottom: 30, color: '#424242' }}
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
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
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
                padding: 12,
                backgroundColor: '#1976d2',
                textTransform: 'uppercase',
                fontWeight: 'bold',
              }}
            >
              INICIAR SESIÓN
            </Button>
            <Box textAlign="center">
              <Typography variant="body2" style={{ color: '#1976d2' }}>
                ¿No tiene una cuenta?
              </Typography>
              <Link
                to="/registro"
                style={{
                  textDecoration: 'none',
                  color: '#1976d2',
                  fontWeight: 500,
                }}
              >
                Regístrese
              </Link>
            </Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;

