/**
 * Rutas de la aplicación - Single source of truth
 */
export const ROUTES = {
  LOGIN: '/login',
  REGISTRO: '/registro',
  HOME: '/home',
  CONSULTA_CLIENTES: '/consulta-clientes',
  MANTENIMIENTO_CLIENTES: '/mantenimiento-clientes',
  MANTENIMIENTO_CLIENTES_EDIT: '/mantenimiento-clientes/:id',
  ERROR_404: '/404',
  ROOT: '/',
};

export const getMantenimientoClientesPath = (id) =>
  id ? `/mantenimiento-clientes/${id}` : '/mantenimiento-clientes';
