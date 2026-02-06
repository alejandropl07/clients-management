import React, { useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  IconButton,
  Box,
  Avatar,
  Divider,
  useMediaQuery,
  useTheme,
} from '@material-ui/core';
import {
  Menu as MenuIcon,
  ExitToApp as ExitToAppIcon,
  Home as HomeIcon,
  People as PeopleIcon,
  AccountCircle as AccountCircleIcon,
} from '@material-ui/icons';
import { useAuth } from '../../context/AuthContext';

const drawerWidth = 280;

const Layout = ({ children }) => {
  const history = useHistory();
  const location = useLocation();
  const { user, logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    logout();
    history.push('/login');
  };

  const menuItems = [
    { text: 'INICIO', icon: <HomeIcon />, path: '/home', code: 'IN' },
    {
      text: 'Consulta Clientes',
      icon: <PeopleIcon />,
      path: '/consulta-clientes',
      code: 'CC',
    },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  const drawer = (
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
          style={{
            fontWeight: 'bold',
            color: '#000000',
            fontSize: '16px',
          }}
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
        <Divider style={ { marginBottom : 10}}/>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.path}
            onClick={() => {
              history.push(item.path);
              setMobileOpen(false);
            }}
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
  );

  return (
    <Box display="flex">
      <AppBar
        position="fixed"
        style={{
          zIndex: 1300,
          backgroundColor: '#00152A',
          boxShadow: 'none',
          height: 64,
        }}
      >
        <Toolbar
          style={{
            minHeight: 64,
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            style={{
              marginRight: 16,
              padding: 8,
            }}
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
          >
            <ExitToAppIcon style={{ fontSize: 20 }} />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        style={{
          width: isMobile ? 0 : drawerWidth,
          flexShrink: 0,
        }}
      >
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            PaperProps={{
              style: {
                width: drawerWidth,
                backgroundColor: '#f5f5f5',
                marginTop: 64,
              },
            }}
          >
            {drawer}
          </Drawer>
        ) : (
          <Drawer
            variant="permanent"
            PaperProps={{
              style: {
                width: drawerWidth,
                backgroundColor: '#f5f5f5',
                borderRight: 'none',
                position: 'fixed',
                top: 64,
                height: 'calc(100vh - 64px)',
                zIndex: 1200,
              },
            }}
            open
          >
            {drawer}
          </Drawer>
        )}
      </Box>
      <Box
        component="main"
        style={{
          flexGrow: 1,
          padding: 0,
          marginTop: 64,
          width: isMobile ? '100%' : `calc(100% - ${drawerWidth}px)`,
          backgroundColor: '#ffffff',
          minHeight: 'calc(100vh - 64px)',
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;

