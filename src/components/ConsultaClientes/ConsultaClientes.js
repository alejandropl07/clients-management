import React, { useState, useEffect } from 'react';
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
import { useSnackbar } from 'notistack';

const ConsultaClientes = () => {
  const history = useHistory();
  const { user } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const [clientes, setClientes] = useState([]);
  const [filtros, setFiltros] = useState({
    nombre: '',
    identificacion: '',
  });
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    clienteId: null,
    clienteNombre: '',
  });

  useEffect(() => {
    buscarClientes();
  }, []);

  const buscarClientes = async () => {
    try {
      const data = await clienteService.listado(
        filtros.identificacion,
        filtros.nombre,
        user?.userid
      );
      setClientes(data || []);
    } catch (error) {
      enqueueSnackbar('Error al cargar clientes', { variant: 'error' });
    }
  };

  const handleFiltroChange = (e) => {
    const { name, value } = e.target;
    setFiltros((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEliminar = (cliente) => {
    const clienteId = cliente.id || cliente.Id;
    setDeleteDialog({
      open: true,
      clienteId,
      clienteNombre: `${cliente.nombre || ''} ${cliente.apellidos || ''}`.trim(),
    });
  };

  const confirmarEliminar = async () => {
    if (!deleteDialog.clienteId) {
      enqueueSnackbar('ID de cliente no válido', { variant: 'error' });
      return;
    }
    try {
      await clienteService.eliminar(deleteDialog.clienteId);
      enqueueSnackbar('Cliente eliminado correctamente', { variant: 'success' });
      setDeleteDialog({ open: false, clienteId: null, clienteNombre: '' });
      buscarClientes();
    } catch (error) {
      const errorMessage =
        error.response?.data?.title ||
        error.response?.data?.message ||
        (error.response?.data?.errors && typeof error.response.data.errors === 'object'
          ? Object.values(error.response.data.errors).flat().join(', ')
          : null) ||
        'Error al eliminar cliente';
      enqueueSnackbar(errorMessage, { variant: 'error' });
    }
  };

  const handleEditar = (clienteId) => {
    history.push(`/mantenimiento-clientes/${clienteId}`);
  };

  return (
    <Layout>
      <Box
        style={{
          backgroundColor: '#f8f9fa',
          minHeight: 'calc(100vh - 64px)',
          padding: 24,
        }}
      >
        <Box
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 8,
            padding: 24,
            boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.06)',
          }}
        >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          marginBottom={3}
        >
          <Typography
            variant="h5"
            style={{
              fontWeight: 'bold',
              color: '#303030',
              fontSize: '24px',
            }}
          >
            Consulta de clientes
          </Typography>
          <Box>
            <Button
              variant="contained"
              startIcon={<AddIcon style={{ color: '#303030' }} />}
              onClick={() => history.push('/mantenimiento-clientes')}
              style={{
                marginRight: 10,
                backgroundColor: '#F0F0F0',
                color: '#303030',
                textTransform: 'none',
                border: '1px solid #e0e0e0',
                fontWeight:'600'
              }}
            >
              Agregar
            </Button>
            <Button
              variant="contained"
              startIcon={<ArrowBackIcon style={{ color: '#303030' }} />}
              onClick={() => history.push('/home')}
              style={{
                backgroundColor: '#F0F0F0',
                color: '#303030',
                textTransform: 'none',
                border: '1px solid #e0e0e0',
                fontWeight:'600'
              }}
            >
              Regresar
            </Button>
          </Box>
        </Box>

        <Paper
          elevation={0}
          style={{
            padding: 20,
            marginBottom: 20,
            backgroundColor: '#ffffff',
            border: '1px solid #e0e0e0',
          }}
        >
          <Box display="flex" alignItems="center">
            <TextField
              label="Nombre"
              name="nombre"
              value={filtros.nombre}
              onChange={handleFiltroChange}
              variant="outlined"
              size="small"
              style={{
                flex: 1,
                marginRight: 16,
                backgroundColor: '#ffffff',
              }}
              InputProps={{
                style: { backgroundColor: '#ffffff', color: '#303030' },
              }}
              InputLabelProps={{
                style: { color: '#303030' },
              }}
            />
            <TextField
              label="Identificación"
              name="identificacion"
              value={filtros.identificacion}
              onChange={handleFiltroChange}
              variant="outlined"
              size="small"
              style={{
                flex: 1,
                marginRight: 16,
                backgroundColor: '#ffffff',
              }}
              InputProps={{
                style: { backgroundColor: '#ffffff', color: '#303030' },
              }}
              InputLabelProps={{
                style: { color: '#303030' },
              }}
            />
            <IconButton
              onClick={buscarClientes}
              style={{
                backgroundColor: '#F0F0F0',
                color: '#7A8FA6',
                border: '1px solid #e0e0e0',
                width: 44,
                height: 44,
              }}
            >
              <SearchIcon />
            </IconButton>
          </Box>
        </Paper>

        <TableContainer
          component={Paper}
          elevation={0}
          style={{
            border: '1px solid #e0e0e0',
            borderRadius: 4,
          }}
        >
          <Table>
            <TableHead>
              <TableRow style={{ backgroundColor: '#2196F3' }}>
                <TableCell
                  style={{
                    color: '#FFFFFF',
                    fontWeight: 'bold',
                    fontSize: '14px',
                  }}
                >
                  Identificación
                </TableCell>
                <TableCell
                  style={{
                    color: '#FFFFFF',
                    fontWeight: 'bold',
                    fontSize: '14px',
                  }}
                >
                  Nombre completo
                </TableCell>
                <TableCell
                  style={{
                    color: '#FFFFFF',
                    fontWeight: 'bold',
                    fontSize: '14px',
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
                clientes.map((cliente) => (
                  <TableRow
                    key={cliente.id}
                    style={{ backgroundColor: '#ffffff' }}
                  >
                    <TableCell
                      style={{
                        color: '#7A8FA6',
                        borderBottom: '1px solid #e0e0e0',
                      }}
                    >
                      {cliente.identificacion}
                    </TableCell>
                    <TableCell
                      style={{
                        color: '#7A8FA6',
                        borderBottom: '1px solid #e0e0e0',
                      }}
                    >
                      {cliente.nombre} {cliente.apellidos}
                    </TableCell>
                    <TableCell
                      style={{
                        borderBottom: '1px solid #e0e0e0',
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() => handleEditar(cliente.id)}
                        style={{ color: '#7A8FA6', marginRight: 4 }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleEliminar(cliente)}
                        style={{ color: '#7A8FA6' }}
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

      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, clienteId: null, clienteNombre: '' })}
      >
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Está seguro que desea eliminar al cliente{' '}
            <strong>{deleteDialog.clienteNombre}</strong>?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDeleteDialog({ open: false, clienteId: null, clienteNombre: '' })}
            color="primary"
          >
            Cancelar
          </Button>
          <Button onClick={confirmarEliminar} color="secondary" autoFocus>
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default ConsultaClientes;

