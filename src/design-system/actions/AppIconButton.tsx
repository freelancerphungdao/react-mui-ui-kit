import { IconButton, type IconButtonProps, Tooltip } from '@mui/material'
import type { ReactNode } from 'react'

interface AppIconButtonProps extends IconButtonProps {
  tooltip?: ReactNode
}

export function AppIconButton({ tooltip, ...props }: AppIconButtonProps) {
  const button = <IconButton color="primary" {...props} />

  if (!tooltip) return button

  return <Tooltip title={tooltip}>{button}</Tooltip>
}
