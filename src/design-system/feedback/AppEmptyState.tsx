import InboxIcon from '@mui/icons-material/Inbox'
import { Stack, Typography } from '@mui/material'

interface AppEmptyStateProps {
  title: string
  description?: string
}

export function AppEmptyState({ title, description }: AppEmptyStateProps) {
  return (
    <Stack
      spacing={1}
      sx={{ py: 4, color: 'text.secondary', alignItems: 'center', justifyContent: 'center' }}
    >
      <InboxIcon fontSize="large" />
      <Typography variant="h3">{title}</Typography>
      {description && <Typography variant="body2">{description}</Typography>}
    </Stack>
  )
}
