import React from 'react';
import { Typography, Box, useTheme, useMediaQuery } from '@material-ui/core';
import Layout from '../Layout/Layout';

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Layout>
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        style={{
          minHeight: isMobile ? 'calc(100vh - 56px)' : 'calc(100vh - 64px)',
          backgroundColor: '#ffffff',
          width: '100%',
        }}
      >
        <Typography
          style={{
            fontSize: isMobile ? 32 : 72,
            fontWeight: 'bold',
            color: '#000000',
            fontFamily: 'Roboto, Arial, sans-serif',
            letterSpacing: '0px',
            textAlign: 'center',
          }}
        >
          Bienvenido
        </Typography>
      </Box>
    </Layout>
  );
};

export default Home;
