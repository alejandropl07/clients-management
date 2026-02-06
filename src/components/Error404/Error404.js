import React from 'react';
import { Box, Typography, useTheme, useMediaQuery } from '@material-ui/core';
import { Warning as WarningIcon } from '@material-ui/icons';
import Layout from '../Layout/Layout';

const Error404 = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Layout>
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        style={{
          minHeight: isMobile ? 'calc(100vh - 56px)' : 'calc(100vh - 200px)',
        }}
      >
        <Box display="flex" alignItems="center" marginBottom={2}>
          <WarningIcon
            style={{
              fontSize: isMobile ? 48 : 80,
              color: '#1976d2',
              marginRight: 16,
            }}
          />
          <Typography
            variant="h1"
            style={{
              fontSize: isMobile ? 48 : 80,
              fontWeight: 'bold',
              color: '#1976d2',
            }}
          >
            404
          </Typography>
        </Box>
        <Typography
          variant="h4"
          style={{
            color: '#424242',
            fontWeight: 500,
            fontSize: isMobile ? 18 : 34,
            textAlign: 'center',
          }}
        >
          Oops... Page Not Found!
        </Typography>
      </Box>
    </Layout>
  );
};

export default Error404;
