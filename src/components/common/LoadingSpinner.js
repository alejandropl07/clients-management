import React from 'react';
import { Box, CircularProgress, Typography } from '@material-ui/core';

const LoadingSpinner = ({ message = 'Cargando...' }) => (
  <Box
    display="flex"
    flexDirection="column"
    alignItems="center"
    justifyContent="center"
    minHeight={200}
  >
    <CircularProgress />
    {message && (
      <Typography variant="body2" color="textSecondary" style={{ marginTop: 16 }}>
        {message}
      </Typography>
    )}
  </Box>
);

export default LoadingSpinner;
