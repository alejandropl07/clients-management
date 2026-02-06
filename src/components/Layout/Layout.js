import React, { useState, useCallback, useMemo } from 'react';
import { useHistory } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
  IconButton,
  Box,
  Divider,
  useMediaQuery,
  useTheme,
} from '@material-ui/core';
import {
  Menu as MenuIcon,
  ExitToApp as ExitToAppIcon,
  Home as HomeIcon,
  People as PeopleIcon,
} from '@material-ui/icons';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';

const DRAWER_WIDTH = 280;
const APP_BAR_HEIGHT = 64;

const MENU_ITEMS = [
  { text: 'INICIO', icon: <HomeIcon />, path: ROUTES.HOME, code: 'IN' },
  {
    text: 'Consulta Clientes',
    icon: <PeopleIcon />,
    path: ROUTES.CONSULTA_CLIENTES,
    code: 'CC',
  },
];

const Layout = ({ children }) => {
  const history = useHistory();
  const { user, logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    history.push(ROUTES.LOGIN);
  }, [logout, history]);

  const handleNavClick = useCallback(
    (path) => {
      history.push(path);
      setMobileOpen(false);
    },
    [history]
  );

  const drawerContent = useMemo(
    () => (
      <Box style={{ backgroundColor: '#f5f5f5', height: '100%' }}>
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          padding={3}
          style={{ backgroundColor: '#f5f5f5' }}
        >
          <Box
            style={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              backgroundColor: '#000000',
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              style={{ width: '80%', height: '80%' }}
            >
              <circle cx="12" cy="7" r="4" fill="#ffffff" />
              <ellipse cx="12" cy="17.5" rx="8" ry="4" fill="#ffffff" />
            </svg>
          </Box>
          <Typography
            variant="body1"
            style={{ fontWeight: 'bold', color: '#000000', fontSize: '16px' }}
          >
            {user?.username || 'Nombre de Usuario'}
          </Typography>
        </Box>
        <Divider />
        <List style={{ backgroundColor: '#f5f5f5' }}>
          <ListItem style={{ paddingTop: 8, paddingBottom: 8 }}>
            <Typography
              variant="h6"
              style={{
                fontWeight: 'bold',
                textTransform: 'uppercase',
                color: '#000000',
                fontSize: '28px',
                width: '100%',
                textAlign: 'center',
              }}
            >
              MENÚ
            </Typography>
          </ListItem>
          <Divider style={{ marginBottom: 10 }} />
          {MENU_ITEMS.map((item) => (
            <ListItem
              button
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              style={{
                backgroundColor: 'transparent',
                paddingLeft: 30,
                paddingRight: 16,
              }}
            >
              <ListItemText
                primary={
                  <Typography
                    style={{
                      color: '#000000',
                      fontWeight: 400,
                      fontSize: '16px',
                      fontFamily: 'Roboto, Arial, sans-serif',
                    }}
                  >
                    <span
                      style={{
                        color: '#64b5f6',
                        marginRight: 8,
                        fontWeight: 600,
                      }}
                    >
                      {item.code}
                    </span>
                    {item.text}
                  </Typography>
                }
              />
            </ListItem>
          ))}
        </List>
      </Box>
    ),
    [user?.username, handleNavClick]
  );

  const appBarStyle = useMemo(
    () => ({
      zIndex: 1300,
      backgroundColor: '#00152A',
      boxShadow: 'none',
      height: APP_BAR_HEIGHT,
    }),
    []
  );

  const mainStyle = useMemo(
    () => ({
      flexGrow: 1,
      padding: 0,
      marginTop: APP_BAR_HEIGHT,
      width: isMobile ? '100%' : `calc(100% - ${DRAWER_WIDTH}px)`,
      backgroundColor: '#ffffff',
      minHeight: `calc(100vh - ${APP_BAR_HEIGHT}px)`,
    }),
    [isMobile]
  );

  return (
    <Box display="flex">
      <AppBar position="fixed" style={appBarStyle}>
        <Toolbar
          style={{
            minHeight: APP_BAR_HEIGHT,
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            style={{ marginRight: 16, padding: 8 }}
            aria-label="Abrir menú"
          >
            <MenuIcon style={{ fontSize: 24 }} />
          </IconButton>
          <Typography
            variant="h6"
            style={{
              flexGrow: 1,
              color: '#ffffff',
              fontWeight: 400,
              fontSize: '18px',
              fontFamily: 'Roboto, Arial, sans-serif',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            COMPANIA PRUEBA
          </Typography>
          <Typography
            variant="body1"
            style={{
              marginRight: 16,
              color: '#ffffff',
              fontWeight: 400,
              fontSize: '16px',
              fontFamily: 'Roboto, Arial, sans-serif',
            }}
          >
            {user?.username || 'Nombre de Usuario'}
          </Typography>
          <IconButton
            onClick={handleLogout}
            style={{
              backgroundColor: '#ffffff',
              color: '#000000',
              padding: 8,
              width: 40,
              height: 40,
            }}
            aria-label="Cerrar sesión"
          >
            <ExitToAppIcon style={{ fontSize: 20 }} />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        style={{ width: isMobile ? 0 : DRAWER_WIDTH, flexShrink: 0 }}
      >
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            PaperProps={{
              style: {
                width: DRAWER_WIDTH,
                backgroundColor: '#f5f5f5',
                marginTop: APP_BAR_HEIGHT,
              },
            }}
          >
            {drawerContent}
          </Drawer>
        ) : (
          <Drawer
            variant="permanent"
            PaperProps={{
              style: {
                width: DRAWER_WIDTH,
                backgroundColor: '#f5f5f5',
                borderRight: 'none',
                position: 'fixed',
                top: APP_BAR_HEIGHT,
                height: `calc(100vh - ${APP_BAR_HEIGHT}px)`,
                zIndex: 1200,
              },
            }}
            open
          >
            {drawerContent}
          </Drawer>
        )}
      </Box>
      <Box component="main" style={mainStyle}>
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
