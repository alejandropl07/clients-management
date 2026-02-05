import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { Warning as WarningIcon } from '@material-ui/icons';
import Layout from '../Layout/Layout';

const Error404 = () => {
  return (
    <Layout>
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        style={{ minHeight: 'calc(100vh - 200px)' }}
      >
        <Box display="flex" alignItems="center" gap={2} marginBottom={2}>
          <WarningIcon style={{ fontSize: 80, color: '#1976d2' }} />
          <Typography
            variant="h1"
            style={{
              fontSize: 80,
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
          }}
        >
          Oops... Page Not Found!
        </Typography>
      </Box>
    </Layout>
  );
};

export default Error404;

