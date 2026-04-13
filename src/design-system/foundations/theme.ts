import { createTheme } from '@mui/material/styles'
import { appBreakpoints } from './breakpoints'
import { appColors } from './colors'
import { appTypography } from './typography'

export const appTheme = createTheme({
  breakpoints: {
    values: appBreakpoints,
  },
  spacing: 4,
  palette: {
    mode: 'light',
    primary: appColors.primary,
    secondary: appColors.secondary,
    background: appColors.background,
    success: { main: appColors.semantic.success },
    warning: { main: appColors.semantic.warning },
    error: { main: appColors.semantic.error },
    info: { main: appColors.semantic.info },
    text: {
      primary: appColors.neutral[900],
      secondary: appColors.neutral[700],
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: appTypography,
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 10,
          minHeight: 40,
          paddingInline: 16,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
      },
    },
  },
})
