import type { ReactNode } from 'react';

import { CssBaseline, GlobalStyles, ThemeProvider, createTheme } from '@mui/material';

interface MuiProviderProps {
  children: ReactNode;
}

const muiTheme = createTheme({
  palette: {
    mode: 'light',
  },
  typography: {
    fontFamily: 'var(--s-font-body)',
  },
  shape: {
    borderRadius: 4,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: 'var(--s-bg-panel)',
          color: 'var(--s-text-primary)',
          borderColor: 'var(--s-border-subtle)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: 'var(--s-bg-panel)',
          color: 'var(--s-text-primary)',
        },
        notchedOutline: {
          borderColor: 'var(--s-border-strong)',
        },
      },
    },
  },
});

export const MuiProvider = ({ children }: MuiProviderProps) => {
  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          ':root': {
            color: 'var(--s-text-primary)',
            backgroundColor: 'var(--s-bg-app)',
            fontFamily: 'var(--s-font-body)',
          },
          body: {
            backgroundColor: 'var(--s-bg-app)',
            color: 'var(--s-text-primary)',
          },
        }}
      />
      {children}
    </ThemeProvider>
  );
};
