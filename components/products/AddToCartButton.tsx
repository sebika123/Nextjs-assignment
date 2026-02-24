'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box, Button, Typography, IconButton, Stack, Alert,
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LoginIcon from '@mui/icons-material/Login';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { Product } from '@/lib/types';
import { useAppDispatch, useIsAuthenticated } from '@/lib/hooks';
import { addToCart, openCart } from '@/lib/store/cartSlice';

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const dispatch = useAppDispatch();
  const isAuthenticated = useIsAuthenticated();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    if (!isAuthenticated) {
      router.push(`/login?redirect=/products/${product.id}`);
      return;
    }
    dispatch(addToCart({ product, quantity }));
    dispatch(openCart());
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <Box>
      {/* Quantity selector */}
      <Typography variant="subtitle2" fontWeight={700} gutterBottom>
        Quantity
      </Typography>
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            overflow: 'hidden',
          }}
        >
          <IconButton
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            sx={{ borderRadius: 0, py: 1 }}
          >
            <RemoveIcon />
          </IconButton>
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{ px: 3, minWidth: 50, textAlign: 'center' }}
          >
            {quantity}
          </Typography>
          <IconButton
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            sx={{ borderRadius: 0, py: 1 }}
          >
            <AddIcon />
          </IconButton>
        </Box>
        <Typography variant="body2" color="text.secondary">
          Total: <strong>${(product.price * quantity).toFixed(2)}</strong>
        </Typography>
      </Stack>

      {/* Add to cart button */}
      <Button
        fullWidth
        variant="contained"
        size="large"
        color={added ? 'success' : 'primary'}
        startIcon={added ? <CheckCircleIcon /> : <AddShoppingCartIcon />}
        onClick={handleAdd}
        sx={{
          py: 2,
          borderRadius: 3,
          fontSize: '1rem',
          fontWeight: 700,
          mb: isAuthenticated ? 0 : 2,
        }}
      >
        {added
          ? 'Added to Cart!'
          : isAuthenticated
          ? 'Add to Cart'
          : 'Sign In to Add to Cart'}
      </Button>

      {!isAuthenticated && (
        <Alert
          severity="info"
          icon={<LoginIcon fontSize="small" />}
          action={
            <Button
              size="small"
              color="info"
              onClick={() => router.push('/login')}
            >
              Login
            </Button>
          }
          sx={{ borderRadius: 3 }}
        >
          Please log in to add items to your cart
        </Alert>
      )}
    </Box>
  );
}
