'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Drawer, Box, Typography, IconButton, Button, Divider,
  List, ListItem, Stack, Chip, Alert, Tooltip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { useAppDispatch, useAppSelector, useCartTotal } from '@/lib/hooks';
import {
  closeCart, removeFromCart, updateQuantity, clearCart,
} from '@/lib/store/cartSlice';

export function CartDrawer() {
  const dispatch = useAppDispatch();
  const { items, isOpen } = useAppSelector((s) => s.cart);
  const total = useCartTotal();

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={() => dispatch(closeCart())}
      PaperProps={{
        sx: {
          width: { xs: '100vw', sm: 420 },
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 3,
          py: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'primary.main',
          color: 'white',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <ShoppingCartOutlinedIcon />
          <Typography variant="h6" fontWeight={700}>
            Your Cart
          </Typography>
          {items.length > 0 && (
            <Chip
              label={`${items.length} item${items.length > 1 ? 's' : ''}`}
              size="small"
              sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 600 }}
            />
          )}
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center">
          {items.length > 0 && (
            <Tooltip title="Clear all">
              <IconButton
                size="small"
                onClick={() => dispatch(clearCart())}
                sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: 'white' } }}
              >
                <DeleteForeverIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
          <IconButton
            onClick={() => dispatch(closeCart())}
            sx={{ color: 'white' }}
            size="small"
          >
            <CloseIcon />
          </IconButton>
        </Stack>
      </Box>

      {/* Items */}
      <Box sx={{ flex: 1, overflowY: 'auto', px: 0 }}>
        {items.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              gap: 2,
              p: 4,
              textAlign: 'center',
            }}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                bgcolor: 'grey.100',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShoppingCartOutlinedIcon sx={{ fontSize: 36, color: 'grey.400' }} />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Your cart is empty
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Add some products to get started!
              </Typography>
            </Box>
            <Button
              component={Link}
              href="/products"
              variant="contained"
              onClick={() => dispatch(closeCart())}
              sx={{ mt: 1, borderRadius: 3 }}
            >
              Browse Products
            </Button>
          </Box>
        ) : (
          <List disablePadding>
            {items.map(({ product, quantity }, index) => (
              <Box key={product.id}>
                <ListItem
                  sx={{ px: 3, py: 2.5, alignItems: 'flex-start' }}
                  disablePadding
                >
                  {/* Product image */}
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
                      mr: 2,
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

                  {/* Details */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          flex: 1,
                          mr: 1,
                          lineHeight: 1.4,
                        }}
                      >
                        {product.title}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => dispatch(removeFromCart(product.id))}
                        sx={{ color: 'grey.400', '&:hover': { color: 'error.main' }, mt: -0.5 }}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Box>

                    <Typography variant="body2" color="primary" fontWeight={700} sx={{ mb: 1.5 }}>
                      ${product.price.toFixed(2)}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      {/* Qty controls */}
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          border: '1px solid',
                          borderColor: 'divider',
                          borderRadius: 2,
                          overflow: 'hidden',
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() =>
                            dispatch(updateQuantity({ productId: product.id, quantity: quantity - 1 }))
                          }
                          sx={{ borderRadius: 0, py: 0.5 }}
                        >
                          <RemoveIcon sx={{ fontSize: 14 }} />
                        </IconButton>
                        <Typography
                          variant="body2"
                          fontWeight={700}
                          sx={{ px: 1.5, minWidth: 32, textAlign: 'center' }}
                        >
                          {quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() =>
                            dispatch(updateQuantity({ productId: product.id, quantity: quantity + 1 }))
                          }
                          sx={{ borderRadius: 0, py: 0.5 }}
                        >
                          <AddIcon sx={{ fontSize: 14 }} />
                        </IconButton>
                      </Box>

                      <Typography variant="subtitle2" fontWeight={700}>
                        ${(product.price * quantity).toFixed(2)}
                      </Typography>
                    </Box>
                  </Box>
                </ListItem>
                {index < items.length - 1 && <Divider />}
              </Box>
            ))}
          </List>
        )}
      </Box>

      {/* Footer */}
      {items.length > 0 && (
        <Box
          sx={{
            px: 3,
            py: 3,
            borderTop: '1px solid',
            borderColor: 'divider',
            bgcolor: 'grey.50',
          }}
        >
          {total < 50 && (
            <Alert
              severity="info"
              sx={{ mb: 2, borderRadius: 2, fontSize: 12 }}
              icon={<ShoppingBagOutlinedIcon fontSize="small" />}
            >
              Add ${(50 - total).toFixed(2)} more for <strong>free shipping!</strong>
            </Alert>
          )}

          <Stack spacing={1} sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Subtotal</Typography>
              <Typography variant="body2" fontWeight={600}>${total.toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Shipping</Typography>
              <Typography variant="body2" fontWeight={600} color={total >= 50 ? 'success.main' : 'text.primary'}>
                {total >= 50 ? 'FREE' : '$5.99'}
              </Typography>
            </Box>
            <Divider />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="subtitle1" fontWeight={700}>Total</Typography>
              <Typography variant="subtitle1" fontWeight={800} color="primary">
                ${(total + (total >= 50 ? 0 : 5.99)).toFixed(2)}
              </Typography>
            </Box>
          </Stack>

          <Button
            component={Link}
            href="/cart"
            onClick={() => dispatch(closeCart())}
            variant="outlined"
            fullWidth
            sx={{ mb: 1.5, borderRadius: 3 }}
          >
            View Full Cart
          </Button>
          <Button
            variant="contained"
            fullWidth
            sx={{ borderRadius: 3, py: 1.5 }}
          >
            Checkout
          </Button>
        </Box>
      )}
    </Drawer>
  );
}
