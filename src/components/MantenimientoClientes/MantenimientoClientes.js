import React, { useState, useEffect, useCallback } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  Paper,
  Avatar,
  IconButton,
  Divider,
  useTheme,
  useMediaQuery,
} from '@material-ui/core';
import {
  Save as SaveIcon,
  ArrowBack as ArrowBackIcon,
  AccountCircle as AccountCircleIcon,
} from '@material-ui/icons';
import Layout from '../Layout/Layout';
import { clienteService, interesesService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useApiError } from '../../hooks/useApiError';
import { useForm } from '../../hooks/useForm';
import { ROUTES } from '../../constants/routes';

const INITIAL_FORM_DATA = {
  nombre: '',
  apellidos: '',
  identificacion: '',
  telefonoCelular: '',
  otroTelefono: '',
  direccion: '',
  fNacimiento: '',
  fAfiliacion: '',
  sexo: '',
  resenaPersonal: '',
  imagen: '',
  interesFK: '',
};

const MAX_LENGTHS = {
  nombre: 50,
  apellidos: 100,
  identificacion: 20,
  telefonoCelular: 20,
  otroTelefono: 20,
  direccion: 200,
  resenaPersonal: 200,
};

const validateMantenimiento = (values) => {
  const errors = {};
  if (!values.nombre?.trim()) {
    errors.nombre = 'El nombre es requerido';
  } else if (values.nombre.length > MAX_LENGTHS.nombre) {
    errors.nombre = `El nombre no puede exceder ${MAX_LENGTHS.nombre} caracteres`;
  }
  if (!values.apellidos?.trim()) {
    errors.apellidos = 'Los apellidos son requeridos';
  } else if (values.apellidos.length > MAX_LENGTHS.apellidos) {
    errors.apellidos = `Los apellidos no pueden exceder ${MAX_LENGTHS.apellidos} caracteres`;
  }
  if (!values.identificacion?.trim()) {
    errors.identificacion = 'La identificación es requerida';
  } else if (values.identificacion.length > MAX_LENGTHS.identificacion) {
    errors.identificacion = `La identificación no puede exceder ${MAX_LENGTHS.identificacion} caracteres`;
  }
  if (!values.telefonoCelular?.trim()) {
    errors.telefonoCelular = 'El teléfono celular es requerido';
  } else if (values.telefonoCelular.length > MAX_LENGTHS.telefonoCelular) {
    errors.telefonoCelular = `El teléfono celular no puede exceder ${MAX_LENGTHS.telefonoCelular} caracteres`;
  }
  if (values.otroTelefono?.length > MAX_LENGTHS.otroTelefono) {
    errors.otroTelefono = `El otro teléfono no puede exceder ${MAX_LENGTHS.otroTelefono} caracteres`;
  }
  if (!values.direccion?.trim()) {
    errors.direccion = 'La dirección es requerida';
  } else if (values.direccion.length > MAX_LENGTHS.direccion) {
    errors.direccion = `La dirección no puede exceder ${MAX_LENGTHS.direccion} caracteres`;
  }
  if (!values.fNacimiento) {
    errors.fNacimiento = 'La fecha de nacimiento es requerida';
  }
  if (!values.fAfiliacion) {
    errors.fAfiliacion = 'La fecha de afiliación es requerida';
  }
  if (!values.sexo) {
    errors.sexo = 'El género es requerido';
  }
  if (values.resenaPersonal?.length > MAX_LENGTHS.resenaPersonal) {
    errors.resenaPersonal = `La reseña no puede exceder ${MAX_LENGTHS.resenaPersonal} caracteres`;
  }
  if (!values.interesFK) {
    errors.interesFK = 'El interés es requerido';
  }
  return errors;
};

const formatDateForInput = (isoString) =>
  isoString ? isoString.split('T')[0] : '';

const buildClientePayload = (formData, userid, id = null) => {
  const base = {
    nombre: formData.nombre,
    apellidos: formData.apellidos,
    identificacion: formData.identificacion,
    celular: formData.telefonoCelular,
    otroTelefono: formData.otroTelefono || '',
    direccion: formData.direccion,
    fNacimiento: formData.fNacimiento,
    fAfiliacion: formData.fAfiliacion,
    sexo: formData.sexo,
    resennaPersonal: formData.resenaPersonal || '',
    imagen: formData.imagen || '',
    interesFK: formData.interesFK,
    usuarioId: userid,
  };
  if (id) {
    return { ...base, id };
  }
  return {
    ...base,
    fNacimiento: formData.fNacimiento
      ? new Date(formData.fNacimiento).toISOString()
      : '',
    fAfiliacion: formData.fAfiliacion
      ? new Date(formData.fAfiliacion).toISOString()
      : '',
  };
};

const inputLabelProps = { style: { color: '#303030' } };

const MantenimientoClientes = () => {
  const history = useHistory();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { id } = useParams();
  const { user } = useAuth();
  const { showError, showSuccess } = useApiError();
  const [intereses, setIntereses] = useState([]);
  const [imagenPreview, setImagenPreview] = useState('');
  const { formData, setFormData, errors, handleChange, validateForm } = useForm(
    INITIAL_FORM_DATA,
    validateMantenimiento
  );

  const cargarIntereses = useCallback(async () => {
    try {
      const data = await interesesService.listado();
      setIntereses(data || []);
    } catch (error) {
      showError(error, 'Error al cargar intereses');
    }
  }, [showError]);

  const cargarCliente = useCallback(async () => {
    if (!id) return;
    try {
      const data = await clienteService.obtener(id);
      const newFormData = {
        nombre: data.nombre || '',
        apellidos: data.apellidos || '',
        identificacion: data.identificacion || '',
        telefonoCelular: data.telefonoCelular || '',
        otroTelefono: data.otroTelefono || '',
        direccion: data.direccion || '',
        fNacimiento: formatDateForInput(data.fNacimiento),
        fAfiliacion: formatDateForInput(data.fAfiliacion),
        sexo: data.sexo || '',
        resenaPersonal: data.resenaPersonal || '',
        imagen: data.imagen || '',
        interesFK: data.interesesId || '',
      };
      setFormData(newFormData);
      if (data.imagen) {
        setImagenPreview(`data:image/jpeg;base64,${data.imagen}`);
      }
    } catch (error) {
      showError(error, 'Error al cargar cliente');
    }
  }, [id, setFormData, showError]);

  useEffect(() => {
    cargarIntereses();
  }, [cargarIntereses]);

  useEffect(() => {
    if (id) {
      cargarCliente();
    }
  }, [id, cargarCliente]);

  const handleImageChange = useCallback(
    (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(',')[1];
        setFormData((prev) => ({ ...prev, imagen: base64String }));
        setImagenPreview(reader.result);
      };
      reader.readAsDataURL(file);
    },
    [setFormData]
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      try {
        const payload = buildClientePayload(
          formData,
          user?.userid,
          id || undefined
        );

        if (id) {
          await clienteService.actualizar(payload);
          showSuccess('Cliente actualizado correctamente');
        } else {
          await clienteService.crear(payload);
          showSuccess('Cliente creado correctamente');
        }
        history.push(ROUTES.CONSULTA_CLIENTES);
      } catch (error) {
        showError(
          error,
          `Error al ${id ? 'actualizar' : 'crear'} cliente`
        );
      }
    },
    [formData, user?.userid, id, validateForm, history, showError, showSuccess]
  );

  const headerPadding = isMobile ? '12px 16px' : '16px 30px';
  const formPadding = isMobile ? 16 : 30;
  const gridSpacing = 3;
  const inputProps = isMobile
    ? { style: { padding: '8px 12px' } }
    : { style: { padding: '3px 5px' } };

  return (
    <Layout>
      <Box
        style={{
          backgroundColor: '#f8f9fa',
          minHeight: isMobile ? 'calc(100vh - 56px)' : 'calc(100vh - 64px)',
          overflowX: 'hidden',
          padding: isMobile ? 16 : 24,
        }}
      >
        <Box
          style={{
            borderRadius: 8,
            overflow: 'hidden',
            boxShadow:
              '0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.06)',
          }}
        >
          {/* Header: stacked on mobile */}
          <Box
            display="flex"
            flexDirection={isMobile ? 'column' : 'row'}
            justifyContent="space-between"
            alignItems={isMobile ? 'stretch' : 'center'}
            style={{
              backgroundColor: '#ffffff',
              padding: headerPadding,
              borderRadius: 0,
            }}
          >
            <Box
              display="flex"
              alignItems="center"
              style={{ marginBottom: isMobile ? 12 : 0 }}
            >
              <input
                accept="image/*"
                style={{ display: 'none' }}
                id="image-upload"
                type="file"
                onChange={handleImageChange}
              />
              <label htmlFor="image-upload">
                <IconButton
                  component="span"
                  style={{ padding: 0, marginRight: 12 }}
                >
                  {imagenPreview ? (
                    <Avatar
                      src={imagenPreview}
                      style={{ width: 40, height: 40 }}
                    />
                  ) : (
                    <AccountCircleIcon
                      style={{ fontSize: 40, color: '#303030' }}
                    />
                  )}
                </IconButton>
              </label>
              <Typography
                variant="h5"
                style={{
                  fontWeight: 'bold',
                  color: '#303030',
                  fontSize: isMobile ? 18 : 24,
                }}
              >
                Mantenimiento de clientes
              </Typography>
            </Box>
            <Box
              display="flex"
              flexDirection={isMobile ? 'column' : 'row'}
              style={{ gap: isMobile ? 8 : 0 }}
            >
              <Button
                variant="contained"
                fullWidth={isMobile}
                startIcon={<SaveIcon style={{ color: '#303030' }} />}
                onClick={handleSubmit}
                style={{
                  marginRight: isMobile ? 0 : 10,
                  backgroundColor: '#F0F0F0',
                  color: '#303030',
                  textTransform: 'none',
                  fontWeight: 600,
                  border: '1px solid #d0d0d0',
                }}
              >
                Guardar
              </Button>
              <Button
                variant="contained"
                fullWidth={isMobile}
                startIcon={<ArrowBackIcon style={{ color: '#303030' }} />}
                onClick={() => history.push(ROUTES.CONSULTA_CLIENTES)}
                style={{
                  backgroundColor: '#F0F0F0',
                  color: '#303030',
                  textTransform: 'none',
                  border: '1px solid #d0d0d0',
                  fontWeight: 600,
                }}
              >
                Regresar
              </Button>
            </Box>
          </Box>
          <Divider />

          <Paper
            elevation={0}
            style={{
              padding: formPadding,
              backgroundColor: '#ffffff',
              borderRadius: 0,
            }}
          >
            <form onSubmit={handleSubmit}>
              <Grid container spacing={gridSpacing}>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Identificación *"
                    name="identificacion"
                    value={formData.identificacion}
                    onChange={handleChange}
                    error={!!errors.identificacion}
                    helperText={errors.identificacion}
                    variant="outlined"
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={inputProps}
                    InputLabelProps={inputLabelProps}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Nombre *"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    error={!!errors.nombre}
                    helperText={errors.nombre}
                    variant="outlined"
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={inputProps}
                    InputLabelProps={inputLabelProps}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Apellidos *"
                    name="apellidos"
                    value={formData.apellidos}
                    onChange={handleChange}
                    error={!!errors.apellidos}
                    helperText={errors.apellidos}
                    variant="outlined"
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={inputProps}
                    InputLabelProps={inputLabelProps}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    select
                    label="Género *"
                    name="sexo"
                    value={formData.sexo}
                    onChange={handleChange}
                    error={!!errors.sexo}
                    helperText={errors.sexo}
                    variant="outlined"
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={inputProps}
                    InputLabelProps={inputLabelProps}
                  >
                    <MenuItem value="M">Masculino</MenuItem>
                    <MenuItem value="F">Femenino</MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Fecha de nacimiento *"
                    name="fNacimiento"
                    type="date"
                    value={formData.fNacimiento}
                    onChange={handleChange}
                    error={!!errors.fNacimiento}
                    helperText={errors.fNacimiento}
                    variant="outlined"
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={inputProps}
                    InputLabelProps={{
                      shrink: true,
                      ...inputLabelProps,
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Fecha de afiliación *"
                    name="fAfiliacion"
                    type="date"
                    value={formData.fAfiliacion}
                    onChange={handleChange}
                    error={!!errors.fAfiliacion}
                    helperText={errors.fAfiliacion}
                    variant="outlined"
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={inputProps}
                    InputLabelProps={{
                      shrink: true,
                      ...inputLabelProps,
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Teléfono Celular *"
                    name="telefonoCelular"
                    value={formData.telefonoCelular}
                    onChange={handleChange}
                    error={!!errors.telefonoCelular}
                    helperText={errors.telefonoCelular}
                    variant="outlined"
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={inputProps}
                    InputLabelProps={inputLabelProps}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Teléfono Otro"
                    name="otroTelefono"
                    value={formData.otroTelefono}
                    onChange={handleChange}
                    error={!!errors.otroTelefono}
                    helperText={errors.otroTelefono}
                    variant="outlined"
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={inputProps}
                    InputLabelProps={inputLabelProps}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    select
                    label="Interes *"
                    name="interesFK"
                    value={formData.interesFK}
                    onChange={handleChange}
                    error={!!errors.interesFK}
                    helperText={errors.interesFK}
                    variant="outlined"
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={inputProps}
                    InputLabelProps={inputLabelProps}
                  >
                    <MenuItem value="">
                      <em>Seleccione</em>
                    </MenuItem>
                    {intereses.map((interes) => (
                      <MenuItem key={interes.id} value={interes.id}>
                        {interes.descripcion}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Dirección *"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleChange}
                    error={!!errors.direccion}
                    helperText={errors.direccion}
                    variant="outlined"
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={{
                      ...inputProps,
                      style: { ...inputProps.style, width: '100%' },
                    }}
                    InputLabelProps={inputLabelProps}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Reseña"
                    name="resenaPersonal"
                    value={formData.resenaPersonal}
                    onChange={handleChange}
                    error={!!errors.resenaPersonal}
                    helperText={errors.resenaPersonal}
                    variant="outlined"
                    rows={3}
                    size={isMobile ? 'medium' : 'small'}
                    InputProps={{
                      ...inputProps,
                      style: { ...inputProps.style, width: '100%' },
                    }}
                    InputLabelProps={inputLabelProps}
                  />
                </Grid>
              </Grid>
            </form>
          </Paper>
        </Box>
      </Box>
    </Layout>
  );
};

export default MantenimientoClientes;
