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
    setDeleteDialog({
      open: true,
      clienteId: cliente.id,
      clienteNombre: `${cliente.nombre} ${cliente.apellidos}`,
    });
  };

  const confirmarEliminar = async () => {
    try {
      await clienteService.eliminar(deleteDialog.clienteId);
      enqueueSnackbar('Cliente eliminado correctamente', { variant: 'success' });
      setDeleteDialog({ open: false, clienteId: null, clienteNombre: '' });
      buscarClientes();
    } catch (error) {
      enqueueSnackbar('Error al eliminar cliente', { variant: 'error' });
    }
  };

  const handleEditar = (clienteId) => {
    history.push(`/mantenimiento-clientes/${clienteId}`);
  };

  return (
    <Layout>
      <Box>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          marginBottom={3}
        >
          <Typography variant="h5" style={{ fontWeight: 'bold' }}>
            Consulta de clientes
          </Typography>
          <Box>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => history.push('/mantenimiento-clientes')}
              style={{ marginRight: 10 }}
            >
              + Agregar
            </Button>
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={() => history.push('/home')}
            >
              ← Regresar
            </Button>
          </Box>
        </Box>

        <Paper elevation={2} style={{ padding: 20, marginBottom: 20 }}>
          <Box display="flex" gap={2} alignItems="center">
            <TextField
              label="Nombre"
              name="nombre"
              value={filtros.nombre}
              onChange={handleFiltroChange}
              variant="outlined"
              size="small"
              style={{ flex: 1 }}
            />
            <TextField
              label="Identificación"
              name="identificacion"
              value={filtros.identificacion}
              onChange={handleFiltroChange}
              variant="outlined"
              size="small"
              style={{ flex: 1 }}
            />
            <IconButton
              color="primary"
              onClick={buscarClientes}
              style={{ backgroundColor: '#e3f2fd' }}
            >
              <SearchIcon />
            </IconButton>
          </Box>
        </Paper>

        <TableContainer component={Paper} elevation={2}>
          <Table>
            <TableHead>
              <TableRow style={{ backgroundColor: '#1976d2' }}>
                <TableCell style={{ color: 'white', fontWeight: 'bold' }}>
                  Identificación
                </TableCell>
                <TableCell style={{ color: 'white', fontWeight: 'bold' }}>
                  Nombre completo
                </TableCell>
                <TableCell style={{ color: 'white', fontWeight: 'bold' }}>
                  Acciones
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {clientes.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    No hay clientes registrados
                  </TableCell>
                </TableRow>
              ) : (
                clientes.map((cliente) => (
                  <TableRow key={cliente.id} hover>
                    <TableCell>{cliente.identificacion}</TableCell>
                    <TableCell>
                      {cliente.nombre} {cliente.apellidos}
                    </TableCell>
                    <TableCell>
                      <IconButton
                        color="primary"
                        size="small"
                        onClick={() => handleEditar(cliente.id)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="secondary"
                        size="small"
                        onClick={() => handleEliminar(cliente)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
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

