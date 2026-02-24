import Link from 'next/link';
import { Container, Box, Typography, Button, Stack } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import StorefrontIcon from '@mui/icons-material/Storefront';

export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 15, textAlign: 'center' }}>
      <Typography
        variant="h1"
        fontWeight={900}
        sx={{ fontSize: { xs: '6rem', md: '10rem' }, color: 'grey.200', letterSpacing: '-4px', lineHeight: 1 }}
      >
        404
      </Typography>
      <Typography variant="h4" fontWeight={800} gutterBottom sx={{ mt: 2 }}>
        Page not found
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 5 }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </Typography>
      <Stack direction="row" spacing={2} justifyContent="center">
        <Button
          component={Link}
          href="/"
          variant="contained"
          startIcon={<HomeIcon />}
          sx={{ borderRadius: 3, px: 3 }}
        >
          Go Home
        </Button>
        <Button
          component={Link}
          href="/products"
          variant="outlined"
          startIcon={<StorefrontIcon />}
          sx={{ borderRadius: 3, px: 3 }}
        >
          Browse Products
        </Button>
      </Stack>
    </Container>
  );
}
