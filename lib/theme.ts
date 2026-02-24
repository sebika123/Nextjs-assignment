'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1a237e',       // Deep indigo
      light: '#534bae',
      dark: '#000051',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#e65100',       // Deep orange accent
      light: '#ff833a',
      dark: '#ac1900',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1a2e',
      secondary: '#5c5c7a',
    },
    divider: '#e0e0e0',
    error: { main: '#c62828' },
    success: { main: '#2e7d32' },
    warning: { main: '#e65100' },
    info: { main: '#0277bd' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, letterSpacing: '-0.01em' },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 500 },
    button: { fontWeight: 600, textTransform: 'none', letterSpacing: '0.01em' },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0px 1px 3px rgba(0,0,0,0.08)',
    '0px 2px 6px rgba(0,0,0,0.08)',
    '0px 4px 12px rgba(0,0,0,0.08)',
    '0px 6px 16px rgba(0,0,0,0.1)',
    '0px 8px 24px rgba(0,0,0,0.1)',
    '0px 12px 32px rgba(0,0,0,0.1)',
    '0px 16px 40px rgba(0,0,0,0.12)',
    '0px 20px 48px rgba(0,0,0,0.12)',
    '0px 24px 56px rgba(0,0,0,0.14)',
    '0px 28px 64px rgba(0,0,0,0.14)',
    '0px 32px 72px rgba(0,0,0,0.16)',
    '0px 36px 80px rgba(0,0,0,0.16)',
    '0px 40px 88px rgba(0,0,0,0.18)',
    '0px 44px 96px rgba(0,0,0,0.18)',
    '0px 48px 104px rgba(0,0,0,0.2)',
    '0px 52px 112px rgba(0,0,0,0.2)',
    '0px 56px 120px rgba(0,0,0,0.22)',
    '0px 60px 128px rgba(0,0,0,0.22)',
    '0px 64px 136px rgba(0,0,0,0.24)',
    '0px 68px 144px rgba(0,0,0,0.24)',
    '0px 72px 152px rgba(0,0,0,0.26)',
    '0px 76px 160px rgba(0,0,0,0.26)',
    '0px 80px 168px rgba(0,0,0,0.28)',
    '0px 84px 176px rgba(0,0,0,0.28)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          fontWeight: 600,
          transition: 'all 0.2s ease',
          '&:hover': { transform: 'translateY(-1px)' },
          '&:active': { transform: 'translateY(0)' },
        },
        contained: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          '&:hover': { boxShadow: '0 6px 16px rgba(0,0,0,0.2)' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid #eeeeee',
          transition: 'all 0.25s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 500 },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: { borderRadius: 16 },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { borderRadius: '16px 0 0 16px' },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 0 #e0e0e0',
          backdropFilter: 'blur(8px)',
        },
      },
    },
    MuiRating: {
      styleOverrides: {
        iconFilled: { color: '#f59e0b' },
        iconEmpty: { color: '#e0e0e0' },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: { borderRadius: 8 },
      },
    },
  },
});

export default theme;
