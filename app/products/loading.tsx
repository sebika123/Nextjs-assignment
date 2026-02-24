import { Container, Box, Skeleton, Stack } from '@mui/material';
import { ProductGridSkeleton } from '@/components/products/ProductSkeleton';

export default function ProductsLoading() {
  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>
      <Box sx={{ mb: 4 }}>
        <Skeleton variant="text" sx={{ fontSize: '3rem', width: 300, mb: 1 }} />
        <Skeleton variant="text" sx={{ width: 150 }} />
      </Box>
      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <Skeleton variant="rectangular" sx={{ flex: 1, height: 40, borderRadius: 3 }} />
        <Skeleton variant="rectangular" sx={{ width: 180, height: 40, borderRadius: 3 }} />
        <Skeleton variant="rectangular" sx={{ width: 120, height: 40, borderRadius: 3 }} />
      </Stack>
      <ProductGridSkeleton count={8} />
    </Container>
  );
}
