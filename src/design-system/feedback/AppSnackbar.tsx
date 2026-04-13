import { Alert, Snackbar } from '@mui/material'

interface AppSnackbarProps {
  open: boolean
  message: string
  onClose: () => void
}

export function AppSnackbar({ open, message, onClose }: AppSnackbarProps) {
  return (
    <Snackbar open={open} autoHideDuration={2500} onClose={onClose}>
      <Alert onClose={onClose} severity="success" variant="filled" sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  )
}
