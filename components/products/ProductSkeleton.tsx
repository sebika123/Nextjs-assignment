import { Card, CardContent, Skeleton, Box } from '@mui/material';

export function ProductSkeleton() {
  return (
    <Card sx={{ height: '100%' }}>
      <Skeleton variant="rectangular" sx={{ aspectRatio: '1/1', borderRadius: '16px 16px 0 0' }} />
      <CardContent>
        <Skeleton variant="text" sx={{ fontSize: '0.875rem', mb: 0.5 }} />
        <Skeleton variant="text" sx={{ fontSize: '0.875rem', width: '70%', mb: 1 }} />
        <Skeleton variant="text" sx={{ fontSize: '0.75rem', width: '40%', mb: 1.5 }} />
        <Skeleton variant="text" sx={{ fontSize: '1.25rem', width: '35%', mb: 2 }} />
        <Skeleton variant="rectangular" height={40} sx={{ borderRadius: 3 }} />
      </CardContent>
    </Card>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)',
        },
        gap: 3,
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </Box>
  );
}
