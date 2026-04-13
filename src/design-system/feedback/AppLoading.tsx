import { CircularProgress, Stack, Typography } from '@mui/material'

interface AppLoadingProps {
  label?: string
}

export function AppLoading({ label = 'Loading...' }: AppLoadingProps) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <CircularProgress size={20} />
      <Typography variant="body2">{label}</Typography>
    </Stack>
  )
}
