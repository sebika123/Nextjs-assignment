'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Container, Typography, Box, Paper, Grid, IconButton,
  Button, Divider, Stack, Alert, Chip, Table,
  TableBody, TableCell, TableContainer, TableHead,
  TableRow, Tooltip,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import LockIcon from '@mui/icons-material/Lock';
import { useAppDispatch, useAppSelector, useCartTotal, useIsAuthenticated } from '@/lib/hooks';
import { removeFromCart, updateQuantity, clearCart } from '@/lib/store/cartSlice';

export default function CartPage() {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((s) => s.cart);
  const total = useCartTotal();
  const isAuthenticated = useIsAuthenticated();

  if (!isAuthenticated) {
    return (
      <Container maxWidth="sm" sx={{ py: 15, textAlign: 'center' }}>
        <Box
          sx={{
            width: 96,
            height: 96,
            borderRadius: '50%',
            bgcolor: 'grey.100',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3,
          }}
        >
          <ShoppingCartOutlinedIcon sx={{ fontSize: 44, color: 'grey.400' }} />
        </Box>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          Sign in to view your cart
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Please log in to access your shopping cart and saved items.
        </Typography>
        <Button
          component={Link}
          href="/login?redirect=/cart"
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          sx={{ borderRadius: 3, px: 4 }}
        >
          Sign In
        </Button>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 15, textAlign: 'center' }}>
        <Box
          sx={{
            width: 96,
            height: 96,
            borderRadius: '50%',
            bgcolor: 'grey.100',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3,
          }}
        >
          <ShoppingBagOutlinedIcon sx={{ fontSize: 44, color: 'grey.400' }} />
        </Box>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          Your cart is empty
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Looks like you haven't added anything yet.
        </Typography>
        <Button
          component={Link}
          href="/products"
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          sx={{ borderRadius: 3, px: 4 }}
        >
          Start Shopping
        </Button>
      </Container>
    );
  }

  const shipping = total >= 50 ? 0 : 5.99;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
        <Box>
          <Typography variant="h3" fontWeight={800} sx={{ letterSpacing: '-1px' }}>
            Shopping Cart
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </Typography>
        </Box>
        <Tooltip title="Clear cart">
          <Button
            startIcon={<DeleteForeverIcon />}
            color="error"
            variant="outlined"
            onClick={() => dispatch(clearCart())}
            sx={{ borderRadius: 3 }}
          >
            Clear Cart
          </Button>
        </Tooltip>
      </Box>

      <Grid container spacing={4}>
        {/* Cart Table */}
        <Grid item xs={12} lg={8}>
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'grey.50' }}>
                  <TableCell sx={{ fontWeight: 700 }}>Product</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Qty</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>Price</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>Subtotal</TableCell>
                  <TableCell />
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map(({ product, quantity }) => (
                  <TableRow key={product.id} hover>
                    {/* Product */}
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 72,
                            height: 72,
                            flexShrink: 0,
                            borderRadius: 2,
                            overflow: 'hidden',
                            border: '1px solid',
                            borderColor: 'divider',
                            bgcolor: 'grey.50',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Image
                            src={product.image}
                            alt={product.title}
                            width={72}
                            height={72}
                            style={{ objectFit: 'contain', padding: '6px' }}
                          />
                        </Box>
                        <Box>
                          <Typography
                            variant="body2"
                            fontWeight={600}
                            component={Link}
                            href={`/products/${product.id}`}
                            sx={{
                              textDecoration: 'none',
                              color: 'text.primary',
                              '&:hover': { color: 'primary.main' },
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              maxWidth: 240,
                            }}
                          >
                            {product.title}
                          </Typography>
                          <Chip
                            label={product.category}
                            size="small"
                            sx={{ mt: 0.5, textTransform: 'capitalize', fontSize: 10 }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>

                    {/* Quantity */}
                    <TableCell align="center">
                      <Box
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          border: '1px solid',
                          borderColor: 'divider',
                          borderRadius: 2,
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() =>
                            dispatch(updateQuantity({ productId: product.id, quantity: quantity - 1 }))
                          }
                          sx={{ borderRadius: 0 }}
                        >
                          <RemoveIcon sx={{ fontSize: 14 }} />
                        </IconButton>
                        <Typography variant="body2" fontWeight={700} sx={{ px: 1.5, minWidth: 28, textAlign: 'center' }}>
                          {quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() =>
                            dispatch(updateQuantity({ productId: product.id, quantity: quantity + 1 }))
                          }
                          sx={{ borderRadius: 0 }}
                        >
                          <AddIcon sx={{ fontSize: 14 }} />
                        </IconButton>
                      </Box>
                    </TableCell>

                    {/* Unit price */}
                    <TableCell align="right">
                      <Typography variant="body2" color="text.secondary">
                        ${product.price.toFixed(2)}
                      </Typography>
                    </TableCell>

                    {/* Subtotal */}
                    <TableCell align="right">
                      <Typography variant="body2" fontWeight={700} color="primary">
                        ${(product.price * quantity).toFixed(2)}
                      </Typography>
                    </TableCell>

                    {/* Delete */}
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        onClick={() => dispatch(removeFromCart(product.id))}
                        sx={{ color: 'grey.400', '&:hover': { color: 'error.main' } }}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Button
            component={Link}
            href="/products"
            variant="text"
            sx={{ mt: 2, borderRadius: 3 }}
          >
            ← Continue Shopping
          </Button>
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} lg={4}>
          <Paper
            elevation={0}
            sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, p: 3, position: 'sticky', top: 88 }}
          >
            <Typography variant="h6" fontWeight={800} gutterBottom>
              Order Summary
            </Typography>

            <Stack spacing={1.5} sx={{ mb: 2 }}>
              {items.map(({ product, quantity }) => (
                <Box key={product.id} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary" sx={{ flex: 1, mr: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {product.title} ×{quantity}
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    ${(product.price * quantity).toFixed(2)}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Stack spacing={1.5} sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                <Typography variant="body2" fontWeight={600}>${total.toFixed(2)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Shipping</Typography>
                <Typography variant="body2" fontWeight={600} color={shipping === 0 ? 'success.main' : 'text.primary'}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Tax (8%)</Typography>
                <Typography variant="body2" fontWeight={600}>${tax.toFixed(2)}</Typography>
              </Box>
              <Divider />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="subtitle1" fontWeight={800}>Total</Typography>
                <Typography variant="subtitle1" fontWeight={800} color="primary">
                  ${grandTotal.toFixed(2)}
                </Typography>
              </Box>
            </Stack>

            {total < 50 && (
              <Alert severity="info" sx={{ mb: 2, borderRadius: 2, fontSize: 12 }}>
                Add <strong>${(50 - total).toFixed(2)}</strong> more for free shipping!
              </Alert>
            )}

            <Button
              variant="contained"
              fullWidth
              size="large"
              startIcon={<LockIcon />}
              sx={{ borderRadius: 3, py: 1.5, fontWeight: 700 }}
            >
              Proceed to Checkout
            </Button>

            <Stack direction="row" justifyContent="center" spacing={1} sx={{ mt: 2 }}>
              <Typography variant="caption" color="text.disabled">Secure & encrypted checkout</Typography>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
