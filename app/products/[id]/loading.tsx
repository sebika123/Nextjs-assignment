import { Container, Grid, Skeleton, Box, Stack } from '@mui/material';

export default function ProductLoading() {
  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>
      <Stack direction="row" spacing={1} sx={{ mb: 4 }}>
        {[80, 100, 120, 200].map((w, i) => (
          <Skeleton key={i} variant="text" sx={{ width: w, fontSize: '0.875rem' }} />
        ))}
      </Stack>

      <Grid container spacing={6}>
        <Grid item xs={12} md={5}>
          <Skeleton variant="rectangular" sx={{ aspectRatio: '1/1', borderRadius: 4 }} />
        </Grid>
        <Grid item xs={12} md={7}>
          <Skeleton variant="rectangular" sx={{ width: 100, height: 28, borderRadius: 4, mb: 2 }} />
          <Skeleton variant="text" sx={{ fontSize: '2rem', mb: 1 }} />
          <Skeleton variant="text" sx={{ fontSize: '2rem', width: '80%', mb: 2 }} />
          <Skeleton variant="text" sx={{ width: 200, mb: 3 }} />
          <Skeleton variant="text" sx={{ fontSize: '2.5rem', width: 120, mb: 3 }} />
          <Skeleton variant="text" sx={{ mb: 1 }} />
          <Skeleton variant="text" sx={{ mb: 1 }} />
          <Skeleton variant="text" sx={{ width: '70%', mb: 3 }} />
          <Skeleton variant="rectangular" sx={{ height: 60, borderRadius: 3, mb: 2 }} />
          <Skeleton variant="rectangular" sx={{ height: 60, borderRadius: 3 }} />
        </Grid>
      </Grid>
    </Container>
  );
}
