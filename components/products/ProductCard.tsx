'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card, CardContent, CardActions, Typography, Button,
  Box, Chip, Rating, IconButton, Tooltip,
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Product } from '@/lib/types';
import { useAppDispatch, useIsAuthenticated } from '@/lib/hooks';
import { addToCart, openCart } from '@/lib/store/cartSlice';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const isAuthenticated = useIsAuthenticated();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    dispatch(addToCart({ product, quantity: 1 }));
    dispatch(openCart());
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'visible',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          boxShadow: 'none',
          transition: 'box-shadow 0.25s',
          pointerEvents: 'none',
        },
        '&:hover::before': {
          boxShadow: '0 0 0 2px',
          color: 'primary.main',
        },
      }}
    >
      {/* Image area */}
      <Box
        component={Link}
        href={`/products/${product.id}`}
        sx={{
          position: 'relative',
          display: 'block',
          bgcolor: 'grey.50',
          borderRadius: '16px 16px 0 0',
          overflow: 'hidden',
          aspectRatio: '1 / 1',
          '&:hover img': { transform: 'scale(1.06)' },
        }}
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          style={{ objectFit: 'contain', padding: '24px', transition: 'transform 0.4s ease' }}
          sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />

        {/* Category badge */}
        <Chip
          label={product.category}
          size="small"
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            bgcolor: 'rgba(26,35,126,0.85)',
            color: 'white',
            fontWeight: 600,
            fontSize: 10,
            textTransform: 'capitalize',
            backdropFilter: 'blur(4px)',
          }}
        />

        {/* View detail icon */}
        <Tooltip title="View Details">
          <IconButton
            component={Link}
            href={`/products/${product.id}`}
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              bgcolor: 'white',
              opacity: 0,
              transition: 'opacity 0.2s',
              '.MuiCard-root:hover &': { opacity: 1 },
              '&:hover': { bgcolor: 'grey.100' },
              boxShadow: 2,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <OpenInNewIcon sx={{ fontSize: 14 }} />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Content */}
      <CardContent sx={{ flex: 1, pb: 1 }}>
        <Typography
          component={Link}
          href={`/products/${product.id}`}
          variant="body2"
          fontWeight={600}
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textDecoration: 'none',
            color: 'text.primary',
            lineHeight: 1.5,
            mb: 1,
            '&:hover': { color: 'primary.main' },
            transition: 'color 0.2s',
          }}
        >
          {product.title}
        </Typography>

        {/* Rating */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.5 }}>
          <Rating value={product.rating.rate} precision={0.5} size="small" readOnly />
          <Typography variant="caption" color="text.secondary">
            {product.rating.rate} ({product.rating.count})
          </Typography>
        </Box>

        {/* Price */}
        <Typography variant="h6" fontWeight={800} color="primary" sx={{ letterSpacing: '-0.5px' }}>
          ${product.price.toFixed(2)}
        </Typography>
      </CardContent>

      {/* Action */}
      <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
        <Button
          fullWidth
          variant={added ? 'contained' : 'contained'}
          color={added ? 'success' : 'primary'}
          startIcon={added ? <CheckCircleIcon /> : <AddShoppingCartIcon />}
          onClick={handleAddToCart}
          sx={{
            borderRadius: 3,
            py: 1,
            transition: 'all 0.2s',
            ...(added && { pointerEvents: 'none' }),
          }}
        >
          {added ? 'Added!' : 'Add to Cart'}
        </Button>
      </CardActions>
    </Card>
  );
}
