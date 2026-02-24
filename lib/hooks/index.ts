import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from '@/lib/store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useCartItems = () =>
  useAppSelector((s) => s.cart.items);

export const useCartTotal = () =>
  useAppSelector((s) =>
    s.cart.items.reduce((t, i) => t + i.product.price * i.quantity, 0)
  );

export const useCartCount = () =>
  useAppSelector((s) =>
    s.cart.items.reduce((c, i) => c + i.quantity, 0)
  );

export const useIsCartOpen = () =>
  useAppSelector((s) => s.cart.isOpen);

export const useAuth = () =>
  useAppSelector((s) => s.auth);

export const useIsAuthenticated = () =>
  useAppSelector((s) => !!s.auth.token);
