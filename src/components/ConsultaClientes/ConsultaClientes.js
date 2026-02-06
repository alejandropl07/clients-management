import React, { useState, useEffect, useCallback } from 'react';
import { useHistory } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  useTheme,
  useMediaQuery,
} from '@material-ui/core';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  ArrowBack as ArrowBackIcon,
} from '@material-ui/icons';
import Layout from '../Layout/Layout';
import { clienteService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useApiError } from '../../hooks/useApiError';
import { ROUTES, getMantenimientoClientesPath } from '../../constants/routes';

const INITIAL_FILTROS = { nombre: '', identificacion: '' };
const INITIAL_DELETE_DIALOG = { open: false, clienteId: null, clienteNombre: '' };

const getClienteId = (cliente) => cliente.id ?? cliente.Id;
const getClienteNombreCompleto = (cliente) =>
  `${cliente.nombre || ''} ${cliente.apellidos || ''}`.trim();

const cellHeaderStyle = {
  color: '#FFFFFF',
  fontWeight: 'bold',
  fontSize: 14,
  borderRight: '1px solid rgba(255,255,255,0.3)',
};
const cellDataStyle = {
  color: '#7A8FA6',
  borderBottom: '1px solid #e0e0e0',
  borderRight: '1px solid #e0e0e0',
};

const ConsultaClientes = () => {
  const history = useHistory();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user } = useAuth();
  const { showError, showSuccess } = useApiError();
  const [clientes, setClientes] = useState([]);
  const [filtros, setFiltros] = useState(INITIAL_FILTROS);
  const [deleteDialog, setDeleteDialog] = useState(INITIAL_DELETE_DIALOG);

  const buscarClientes = useCallback(async () => {
    if (!user?.userid) return;
    try {
      const data = await clienteService.listado(
        filtros.identificacion,
        filtros.nombre,
        user.userid
      );
      setClientes(data || []);
    } catch (error) {
      showError(error, 'Error al cargar clientes');
    }
  }, [filtros.identificacion, filtros.nombre, user?.userid, showError]);

  useEffect(() => {
    if (user?.userid) {
      buscarClientes();
    }
  }, [user?.userid]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFiltroChange = useCallback((e) => {
    const { name, value } = e.target;
    setFiltros((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleEliminar = useCallback((cliente) => {
    setDeleteDialog({
      open: true,
      clienteId: getClienteId(cliente),
      clienteNombre: getClienteNombreCompleto(cliente),
    });
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setDeleteDialog(INITIAL_DELETE_DIALOG);
  }, []);

  const confirmarEliminar = useCallback(async () => {
    if (!deleteDialog.clienteId) {
      showError(null, 'ID de cliente no válido');
      return;
    }
    try {
      await clienteService.eliminar(deleteDialog.clienteId);
      showSuccess('Cliente eliminado correctamente');
      closeDeleteDialog();
      buscarClientes();
    } catch (error) {
      showError(error, 'Error al eliminar cliente');
    }
  }, [deleteDialog.clienteId, closeDeleteDialog, buscarClientes, showError, showSuccess]);

  const handleEditar = useCallback(
    (clienteId) => {
      history.push(getMantenimientoClientesPath(clienteId));
    },
    [history]
  );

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
            backgroundColor: '#ffffff',
            borderRadius: 8,
            padding: 24,
            boxShadow:
              '0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.06)',
          }}
        >
          {/* Header: stacked on mobile, row on desktop */}
          <Box
            display="flex"
            flexDirection={isMobile ? 'column' : 'row'}
            justifyContent="space-between"
            alignItems={isMobile ? 'stretch' : 'center'}
            marginBottom={3}
          >
            <Typography
              variant="h5"
              style={{
                fontWeight: 'bold',
                color: '#303030',
                fontSize: isMobile ? 18 : 24,
              }}
            >
              Consulta de clientes
            </Typography>
            <Box
              display="flex"
              flexDirection={isMobile ? 'column' : 'row'}
              style={{ minWidth: isMobile ? '100%' : 'auto', gap: isMobile ? 8 : 0 }}
            >
              <Button
                variant="contained"
                fullWidth={isMobile}
                startIcon={<AddIcon style={{ color: '#303030' }} />}
                onClick={() => history.push(ROUTES.MANTENIMIENTO_CLIENTES)}
                style={{
                  marginRight: isMobile ? 0 : 10,
                  backgroundColor: '#F0F0F0',
                  color: '#303030',
                  textTransform: 'none',
                  border: '1px solid #e0e0e0',
                  fontWeight: '600',
                }}
              >
                Agregar
              </Button>
              <Button
                variant="contained"
                fullWidth={isMobile}
                startIcon={<ArrowBackIcon style={{ color: '#303030' }} />}
                onClick={() => history.push(ROUTES.HOME)}
                style={{
                  backgroundColor: '#F0F0F0',
                  color: '#303030',
                  textTransform: 'none',
                  border: '1px solid #e0e0e0',
                  fontWeight: '600',
                }}
              >
                Regresar
              </Button>
            </Box>
          </Box>

          {/* Filtros */}
          <Paper
            elevation={0}
            style={{
              padding: isMobile ? 12 : 20,
              marginBottom: isMobile ? 16 : 20,
              backgroundColor: '#ffffff',
              border: '1px solid #e0e0e0',
            }}
          >
            <Box
              display="flex"
              flexDirection={isMobile ? 'column' : 'row'}
              alignItems={isMobile ? 'stretch' : 'center'}
            >
              <TextField
                label="Nombre"
                name="nombre"
                value={filtros.nombre}
                onChange={handleFiltroChange}
                variant="outlined"
                size="small"
                fullWidth={isMobile}
                style={{
                  backgroundColor: '#ffffff',
                  flex: isMobile ? 'none' : 1,
                  marginRight: isMobile ? 0 : 16,
                }}
                InputProps={{ style: { backgroundColor: '#ffffff', color: '#303030' } }}
                InputLabelProps={{ style: { color: '#303030' } }}
              />
              <TextField
                label="Identificación"
                name="identificacion"
                value={filtros.identificacion}
                onChange={handleFiltroChange}
                variant="outlined"
                size="small"
                fullWidth={isMobile}
                style={{
                  backgroundColor: '#ffffff',
                  flex: isMobile ? 'none' : 1,
                  marginRight: isMobile ? 0 : 16,
                }}
                InputProps={{ style: { backgroundColor: '#ffffff', color: '#303030' } }}
                InputLabelProps={{ style: { color: '#303030' } }}
              />
              <IconButton
                onClick={buscarClientes}
                style={{
                  backgroundColor: '#F0F0F0',
                  color: '#7A8FA6',
                  border: '1px solid #e0e0e0',
                  width: 44,
                  height: 44,
                  alignSelf: isMobile ? 'flex-end' : 'center',
                }}
                aria-label="Buscar"
              >
                <SearchIcon />
              </IconButton>
            </Box>
          </Paper>

          {/* Card view - Mobile */}
          <Box className="clientes-card-view" style={{ marginBottom: 16 }}>
            {clientes.length === 0 ? (
              <Box
                padding={4}
                textAlign="center"
                style={{ color: '#7A8FA6', backgroundColor: '#fafafa', borderRadius: 8 }}
              >
                No hay clientes registrados
              </Box>
            ) : (
              <Box className="clientes-card-list">
                {clientes.map((cliente, index) => (
                  <Box
                    key={getClienteId(cliente)}
                    className="cliente-card"
                    style={{
                      backgroundColor: index % 2 === 0 ? '#ffffff' : '#f5f5f5',
                    }}
                  >
                    <Box className="cliente-card-header">
                      <Box className="cliente-card-info">
                        <Typography
                          variant="body2"
                          style={{ color: '#7A8FA6', fontSize: 12 }}
                        >
                          Identificación
                        </Typography>
                        <Typography
                          variant="body1"
                          style={{
                            fontWeight: 500,
                            color: '#303030',
                            fontSize: 14,
                          }}
                        >
                          {cliente.identificacion}
                        </Typography>
                        <Typography
                          variant="body2"
                          style={{ color: '#7A8FA6', fontSize: 12, marginTop: 4 }}
                        >
                          Nombre completo
                        </Typography>
                        <Typography
                          variant="body1"
                          style={{
                            fontWeight: 500,
                            color: '#303030',
                            fontSize: 14,
                          }}
                        >
                          {getClienteNombreCompleto(cliente)}
                        </Typography>
                      </Box>
                      <Box className="cliente-card-actions">
                        <IconButton
                          size="medium"
                          onClick={() => handleEditar(getClienteId(cliente))}
                          style={{
                            color: '#7A8FA6',
                            backgroundColor: '#f0f0f0',
                          }}
                          aria-label="Editar cliente"
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="medium"
                          onClick={() => handleEliminar(cliente)}
                          style={{
                            color: '#7A8FA6',
                            backgroundColor: '#f0f0f0',
                          }}
                          aria-label="Eliminar cliente"
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Box>

          {/* Table view - Desktop */}
          <TableContainer
            component={Paper}
            elevation={0}
            className="clientes-table-view"
            style={{
              border: '1px solid #e0e0e0',
              borderRadius: 4,
              overflowX: 'auto',
            }}
          >
            <Table size="medium">
              <TableHead>
                <TableRow style={{ backgroundColor: '#2196F3' }}>
                  <TableCell style={cellHeaderStyle}>Identificación</TableCell>
                  <TableCell style={cellHeaderStyle}>Nombre completo</TableCell>
                  <TableCell
                    style={{
                      ...cellHeaderStyle,
                      borderRight: 'none',
                    }}
                  >
                    Acciones
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {clientes.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={3}
                      align="center"
                      style={{ padding: 40, color: '#7A8FA6' }}
                    >
                      No hay clientes registrados
                    </TableCell>
                  </TableRow>
                ) : (
                  clientes.map((cliente, index) => (
                    <TableRow
                      key={getClienteId(cliente)}
                      style={{
                        backgroundColor: index % 2 === 0 ? '#ffffff' : '#f5f5f5',
                      }}
                    >
                      <TableCell style={cellDataStyle}>
                        {cliente.identificacion}
                      </TableCell>
                      <TableCell style={cellDataStyle}>
                        {getClienteNombreCompleto(cliente)}
                      </TableCell>
                      <TableCell
                        style={{
                          ...cellDataStyle,
                          borderRight: 'none',
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() => handleEditar(getClienteId(cliente))}
                          style={{ color: '#7A8FA6', marginRight: 4 }}
                          aria-label="Editar cliente"
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleEliminar(cliente)}
                          style={{ color: '#7A8FA6' }}
                          aria-label="Eliminar cliente"
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>

      <Dialog open={deleteDialog.open} onClose={closeDeleteDialog} fullScreen={isMobile}>
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Está seguro que desea eliminar al cliente{' '}
            <strong>{deleteDialog.clienteNombre}</strong>?
          </DialogContentText>
        </DialogContent>
        <DialogActions style={{ padding: 16 }}>
          <Button onClick={closeDeleteDialog} color="primary" fullWidth={isMobile}>
            Cancelar
          </Button>
          <Button
            onClick={confirmarEliminar}
            color="secondary"
            autoFocus
            fullWidth={isMobile}
          >
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default ConsultaClientes;
