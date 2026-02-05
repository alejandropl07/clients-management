import React from 'react';
import { Typography, Box } from '@material-ui/core';
import Layout from '../Layout/Layout';

const Home = () => {
  return (
    <Layout>
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        style={{
          minHeight: 'calc(100vh - 64px)',
          backgroundColor: '#ffffff',
          width: '100%',
        }}
      >
        <Typography
          style={{
            fontSize: '72px',
            fontWeight: 'bold',
            color: '#000000',
            fontFamily: 'Roboto, Arial, sans-serif',
            letterSpacing: '0px',
          }}
        >
          Bienvenido
        </Typography>
      </Box>
    </Layout>
  );
};

export default Home;

