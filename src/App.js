import React from 'react';
import { BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom';
import { ThemeProvider, createMuiTheme } from '@material-ui/core/styles';
import { CssBaseline } from '@material-ui/core';
import { SnackbarProvider } from 'notistack';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import Login from './components/Login/Login';
import Registro from './components/Registro/Registro';
import Home from './components/Home/Home';
import ConsultaClientes from './components/ConsultaClientes/ConsultaClientes';
import MantenimientoClientes from './components/MantenimientoClientes/MantenimientoClientes';
import Error404 from './components/Error404/Error404';
import { ROUTES } from './constants/routes';

const theme = createMuiTheme({
  palette: {
    primary: {
      main: '#1976d2',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    htmlFontSize: 16,
  },
  overrides: {
    MuiButton: {
      root: {
        '@media (max-width: 599px)': {
          minHeight: 44,
        },
      },
    },
    MuiIconButton: {
      root: {
        '@media (max-width: 599px)': {
          padding: 12,
        },
      },
    },
  },
});

const ROUTE_CONFIG = [
  { path: ROUTES.LOGIN, component: Login, exact: true, public: true },
  { path: ROUTES.REGISTRO, component: Registro, exact: true, public: true },
  { path: ROUTES.HOME, component: Home, exact: true, private: true },
  {
    path: ROUTES.CONSULTA_CLIENTES,
    component: ConsultaClientes,
    exact: true,
    private: true,
  },
  {
    path: ROUTES.MANTENIMIENTO_CLIENTES,
    component: MantenimientoClientes,
    exact: true,
    private: true,
  },
  {
    path: ROUTES.MANTENIMIENTO_CLIENTES_EDIT,
    component: MantenimientoClientes,
    exact: true,
    private: true,
  },
  { path: ROUTES.ERROR_404, component: Error404, exact: true, public: true },
];

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider
        maxSnack={3}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <AuthProvider>
          <Router>
            <Switch>
              {ROUTE_CONFIG.map(({ path, component: Component, exact, public: isPublic, private: isPrivate }) =>
                isPrivate ? (
                  <PrivateRoute
                    key={path}
                    exact={exact}
                    path={path}
                    component={Component}
                  />
                ) : (
                  <Route
                    key={path}
                    exact={exact}
                    path={path}
                    component={Component}
                  />
                )
              )}
              <Route exact path={ROUTES.ROOT}>
                <Redirect to={ROUTES.LOGIN} />
              </Route>
              <Route path="*">
                <Redirect to={ROUTES.ERROR_404} />
              </Route>
            </Switch>
          </Router>
        </AuthProvider>
      </SnackbarProvider>
    </ThemeProvider>
  );
}

export default App;
