import { Card, CardContent, CardHeader, type CardProps } from '@mui/material'
import type { ReactNode } from 'react'

interface AppCardProps extends CardProps {
  headerTitle?: ReactNode
  headerSubtext?: ReactNode
  body: ReactNode
}

export function AppCard({
  headerTitle,
  headerSubtext,
  body,
  ...props
}: AppCardProps) {
  return (
    <Card variant="outlined" {...props}>
      {(headerTitle || headerSubtext) && (
        <CardHeader title={headerTitle} subheader={headerSubtext} />
      )}
      <CardContent>{body}</CardContent>
    </Card>
  )
}
