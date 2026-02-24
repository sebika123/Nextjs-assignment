import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Box, Container, Typography, Breadcrumbs, Chip,
  Paper, Divider, Rating, Stack, Grid,
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import AssignmentReturnOutlinedIcon from '@mui/icons-material/AssignmentReturnOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { getProductById, getAllProducts } from '@/lib/api';
import { AddToCartButton } from '@/components/products/AddToCartButton';
import { ErrorDisplay } from '@/components/ui/ErrorDisplay';

interface ProductPageProps {
  params: { id: string };
}

export async function generateStaticParams() {
  const { data: products } = await getAllProducts();
  return (products ?? []).map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { data: product } = await getProductById(Number(params.id));
  if (!product) return { title: 'Not Found' };
  return {
    title: product.title,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.title,
      description: product.description.slice(0, 160),
      images: [{ url: product.image }],
    },
  };
}

const guarantees = [
  { icon: <LocalShippingOutlinedIcon />, label: 'Free Shipping', sub: 'Orders over $50' },
  { icon: <AssignmentReturnOutlinedIcon />, label: 'Easy Returns', sub: '30-day policy' },
  { icon: <LockOutlinedIcon />, label: 'Secure Pay', sub: '256-bit SSL' },
];

export default async function ProductPage({ params }: ProductPageProps) {
  const id = Number(params.id);
  if (isNaN(id) || id < 1) notFound();

  const { data: product, error } = await getProductById(id);

  if (error) {
    return (
      <Container>
        <ErrorDisplay title="Failed to load product" message={error.message} />
      </Container>
    );
  }

  if (!product) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.image,
    category: product.category,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating.rate,
      reviewCount: product.rating.count,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Container maxWidth="xl" sx={{ py: 5 }}>
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          sx={{ mb: 4 }}
        >
          <Typography
            component={Link}
            href="/"
            variant="body2"
            sx={{ textDecoration: 'none', color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
          >
            Home
          </Typography>
          <Typography
            component={Link}
            href="/products"
            variant="body2"
            sx={{ textDecoration: 'none', color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
          >
            Products
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textTransform: 'capitalize' }}
          >
            {product.category}
          </Typography>
          <Typography
            variant="body2"
            color="text.primary"
            sx={{
              maxWidth: 200,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {product.title}
          </Typography>
        </Breadcrumbs>

        <Grid container spacing={6}>
          {/* Image */}
          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 4,
                p: 5,
                aspectRatio: '1/1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'sticky',
                top: 88,
                bgcolor: 'grey.50',
              }}
            >
              <Image
                src={product.image}
                alt={product.title}
                width={380}
                height={380}
                style={{ objectFit: 'contain', maxHeight: 380 }}
                priority
              />
            </Paper>
          </Grid>

          {/* Details */}
          <Grid item xs={12} md={7}>
            {/* Category */}
            <Chip
              label={product.category}
              color="primary"
              variant="outlined"
              size="small"
              sx={{ mb: 2, textTransform: 'capitalize', fontWeight: 600 }}
            />

            {/* Title */}
            <Typography variant="h4" fontWeight={800} sx={{ mb: 2, letterSpacing: '-0.5px', lineHeight: 1.3 }}>
              {product.title}
            </Typography>

            {/* Rating */}
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <Rating value={product.rating.rate} precision={0.5} readOnly />
              <Typography variant="body2" fontWeight={600}>
                {product.rating.rate}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ({product.rating.count} reviews)
              </Typography>
            </Stack>

            <Divider sx={{ mb: 3 }} />

            {/* Price */}
            <Typography
              variant="h3"
              fontWeight={800}
              color="primary"
              sx={{ mb: 3, letterSpacing: '-1px' }}
            >
              ${product.price.toFixed(2)}
            </Typography>

            {/* Description */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                About this product
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {product.description}
              </Typography>
            </Box>

            {/* Add to Cart */}
            <AddToCartButton product={product} />

            <Divider sx={{ my: 4 }} />

            {/* Guarantees */}
            <Grid container spacing={2}>
              {guarantees.map((g) => (
                <Grid item xs={4} key={g.label}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 3,
                    }}
                  >
                    <Box sx={{ color: 'primary.main', mb: 0.5 }}>{g.icon}</Box>
                    <Typography variant="caption" fontWeight={700} display="block">
                      {g.label}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {g.sub}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
