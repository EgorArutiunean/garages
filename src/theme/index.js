// src/theme/index.js
import { createTheme } from '@mui/material/styles';

const common = {
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
    h1: { fontWeight: 800, fontSize: '42px', lineHeight: 1.1 },
    h2: { fontWeight: 800, fontSize: '32px', lineHeight: 1.15 },
    h3: { fontWeight: 700, fontSize: '24px', lineHeight: 1.2 },
    h4: { fontWeight: 700, fontSize: '20px', lineHeight: 1.25 },
    body1: { fontSize: '16px', lineHeight: 1.6 },
    body2: { fontSize: '14px', lineHeight: 1.6 },
    button: { fontWeight: 700, textTransform: 'none' },
  },
  components: {
    MuiAppBar: { styleOverrides: { root: { backdropFilter: 'saturate(180%) blur(8px)' } } },
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: 12, paddingInline: 16, paddingBlock: 10 } } },
    MuiCard: { styleOverrides: { root: { borderRadius: 16, overflow: 'hidden' } } },
  },
};

const lightPalette = {
  mode: 'light',
  primary: { main: '#6B7280' },
  secondary: { main: '#9CA3AF' },
  text: { primary: '#0F172A', secondary: '#475569' },
  background: { default: '#F8FAFC', paper: '#FFFFFF' },
  divider: 'rgba(15,23,42,0.08)',
};

const darkPalette = {
  mode: 'dark',
  primary: { main: '#CBD5E1' },
  secondary: { main: '#94A3B8' },
  text: { primary: '#E2E8F0', secondary: '#94A3B8' },
  background: { default: '#0B1220', paper: '#101826' },
  divider: 'rgba(226,232,240,0.12)',
};

export const makeTheme = (mode = 'light') =>
  createTheme({
    palette: mode === 'light' ? lightPalette : darkPalette,
    ...common,
    components: {
      ...common.components,
      MuiAppBar: {
        styleOverrides: {
          root: {
            ...common.components.MuiAppBar.styleOverrides.root,
            background: mode === 'light' ? 'rgba(255,255,255,0.9)' : 'rgba(16,24,38,0.9)',
            borderBottom: `1px solid ${mode === 'light' ? 'rgba(15,23,42,0.08)' : 'rgba(226,232,240,0.12)'}`,
          },
        },
      },
    },
  });
