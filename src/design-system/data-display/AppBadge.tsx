import { Badge, type BadgeProps } from '@mui/material'

export type AppBadgeProps = BadgeProps

export function AppBadge(props: AppBadgeProps) {
  return <Badge color="secondary" {...props} />
}
