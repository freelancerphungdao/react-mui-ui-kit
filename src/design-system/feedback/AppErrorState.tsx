import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined'
import { Stack, Typography } from '@mui/material'
import { AppButton } from '../actions/AppButton'

interface AppErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
}

export function AppErrorState({
  title = 'Something went wrong',
  description,
  onRetry,
}: AppErrorStateProps) {
  return (
    <Stack spacing={1.5} sx={{ py: 4, alignItems: 'center' }}>
      <ErrorOutlineIcon color="error" />
      <Typography variant="h3">{title}</Typography>
      {description && (
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      )}
      {onRetry && (
        <AppButton variant="outlined" onClick={onRetry}>
          Retry
        </AppButton>
      )}
    </Stack>
  )
}
