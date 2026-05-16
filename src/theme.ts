import { createTheme, alpha } from '@mui/material/styles';

const palette = {
  primary: '#0F766E',
  primaryDark: '#115E59',
  primaryLight: '#14B8A6',
  secondary: '#4F46E5',
  secondaryDark: '#4338CA',
  secondaryLight: '#818CF8',
  success: '#16A34A',
  warning: '#F59E0B',
  error: '#DC2626',
  info: '#0284C7',
  bg: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#0F172A',
  textSecondary: '#475569',
  border: '#E2E8F0',
};

declare module '@mui/material/styles' {
  interface Palette {
    brand: {
      primary: string;
      secondary: string;
      surface: string;
      border: string;
    };
  }
  interface PaletteOptions {
    brand?: {
      primary: string;
      secondary: string;
      surface: string;
      border: string;
    };
  }
}

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: palette.primary,
      dark: palette.primaryDark,
      light: palette.primaryLight,
      contrastText: '#fff',
    },
    secondary: {
      main: palette.secondary,
      dark: palette.secondaryDark,
      light: palette.secondaryLight,
      contrastText: '#fff',
    },
    success: { main: palette.success, contrastText: '#fff' },
    warning: { main: palette.warning, contrastText: '#fff' },
    error: { main: palette.error, contrastText: '#fff' },
    info: { main: palette.info, contrastText: '#fff' },
    background: {
      default: palette.bg,
      paper: palette.surface,
    },
    text: {
      primary: palette.text,
      secondary: palette.textSecondary,
    },
    divider: palette.border,
    brand: {
      primary: palette.primary,
      secondary: palette.secondary,
      surface: palette.surface,
      border: palette.border,
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily:
      'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontWeight: 800, letterSpacing: '-0.02em' },
    h3: { fontWeight: 700, letterSpacing: '-0.02em' },
    h4: { fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 10, paddingInline: 18, paddingBlock: 8 },
        containedPrimary: {
          background: `linear-gradient(135deg, ${palette.primary} 0%, ${palette.primaryDark} 100%)`,
          '&:hover': {
            background: `linear-gradient(135deg, ${palette.primaryDark} 0%, ${palette.primary} 100%)`,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: `1px solid ${palette.border}`,
          borderRadius: 16,
          background: '#fff',
          transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
        },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'inherit' },
      styleOverrides: {
        root: {
          background: '#fff',
          borderBottom: `1px solid ${palette.border}`,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: '#fff',
          borderRight: `1px solid ${palette.border}`,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: 8 },
      },
    },
    MuiTextField: {
      defaultProps: { size: 'small' },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 8,
          borderRadius: 6,
          backgroundColor: alpha(palette.primary, 0.12),
        },
        bar: { borderRadius: 6 },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-root': {
            background: '#F1F5F9',
            color: palette.textSecondary,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            borderBottom: `1px solid ${palette.border}`,
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          background: palette.text,
          fontSize: 12,
          padding: '6px 10px',
          borderRadius: 8,
        },
      },
    },
  },
});

export const brandColors = palette;
