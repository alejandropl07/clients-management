import axios from 'axios';
import { API_BASE_URL } from '../constants/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      ['token', 'userid', 'username'].forEach((key) =>
        localStorage.removeItem(key)
      );
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (username, password) => {
    const { data } = await api.post('/api/Authenticate/login', {
      username,
      password,
    });
    return data;
  },
  register: async (username, email, password) => {
    const { data } = await api.post('/api/Authenticate/register', {
      username,
      email,
      password,
    });
    return data;
  },
};

export const clienteService = {
  listado: async (identificacion, nombre, usuarioId) => {
    const { data } = await api.post('/api/Cliente/Listado', {
      identificacion: identificacion || '',
      nombre: nombre || '',
      usuarioId,
    });
    return data;
  },
  obtener: async (idCliente) => {
    const { data } = await api.get(`/api/Cliente/Obtener/${idCliente}`);
    return data;
  },
  crear: async (clienteData) => {
    const { data } = await api.post('/api/Cliente/Crear', clienteData);
    return data;
  },
  actualizar: async (clienteData) => {
    const { data } = await api.post('/api/Cliente/Actualizar', clienteData);
    return data;
  },
  eliminar: async (idCliente) => {
    const { data } = await api.delete(`/api/Cliente/Eliminar/${idCliente}`);
    return data;
  },
};

export const interesesService = {
  listado: async () => {
    const { data } = await api.get('/api/Intereses/Listado');
    return data;
  },
};

export default api;
