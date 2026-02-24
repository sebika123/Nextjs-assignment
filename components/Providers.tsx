'use client';

import { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { store } from '@/lib/store';
import theme from '@/lib/theme';
import { hydrateCart } from '@/lib/store/cartSlice';
import { hydrateAuth } from '@/lib/store/authSlice';

function StoreHydrator({ children }: { children: React.ReactNode }) {
  const initialized = useRef(false);
  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      store.dispatch(hydrateCart());
      store.dispatch(hydrateAuth());
    }
  }, []);
  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Provider store={store}>
          <StoreHydrator>{children}</StoreHydrator>
        </Provider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
