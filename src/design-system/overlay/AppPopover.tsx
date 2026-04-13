import { Box, Popover, type PopoverProps } from '@mui/material'
import type { PropsWithChildren } from 'react'

type AppPopoverProps = Omit<PopoverProps, 'children'> & PropsWithChildren

export function AppPopover({ children, ...props }: AppPopoverProps) {
  return (
    <Popover
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      {...props}
    >
      <Box sx={{ p: 2 }}>{children}</Box>
    </Popover>
  )
}
