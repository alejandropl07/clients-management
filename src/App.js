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
});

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
              <Route exact path="/login" component={Login} />
              <Route exact path="/registro" component={Registro} />
              <PrivateRoute exact path="/home" component={Home} />
              <PrivateRoute
                exact
                path="/consulta-clientes"
                component={ConsultaClientes}
              />
              <PrivateRoute
                exact
                path="/mantenimiento-clientes"
                component={MantenimientoClientes}
              />
              <PrivateRoute
                exact
                path="/mantenimiento-clientes/:id"
                component={MantenimientoClientes}
              />
              <Route exact path="/404" component={Error404} />
              <Route exact path="/">
                <Redirect to="/login" />
              </Route>
              <Route path="*">
                <Redirect to="/404" />
              </Route>
            </Switch>
          </Router>
        </AuthProvider>
      </SnackbarProvider>
    </ThemeProvider>
  );
}

export default App;

