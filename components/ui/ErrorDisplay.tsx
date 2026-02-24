import Link from 'next/link';
import { Box, Typography, Button, Alert } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

interface ErrorDisplayProps {
  title?: string;
  message: string;
  retry?: () => void;
}

export function ErrorDisplay({
  title = 'Something went wrong',
  message,
  retry,
}: ErrorDisplayProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 12,
        px: 3,
        textAlign: 'center',
      }}
    >
      <Box
        sx={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          bgcolor: 'error.50',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
        }}
      >
        <ErrorOutlineIcon sx={{ fontSize: 36, color: 'error.main' }} />
      </Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      <Alert severity="error" sx={{ mb: 3, maxWidth: 400, borderRadius: 3 }}>
        {message}
      </Alert>
      <Box sx={{ display: 'flex', gap: 2 }}>
        {retry && (
          <Button variant="contained" onClick={retry} sx={{ borderRadius: 3 }}>
            Try Again
          </Button>
        )}
        <Button
          component={Link}
          href="/"
          variant="outlined"
          sx={{ borderRadius: 3 }}
        >
          Go Home
        </Button>
      </Box>
    </Box>
  );
}
