import { Box, Drawer, type DrawerProps } from '@mui/material'
import type { PropsWithChildren } from 'react'

type AppDrawerProps = Omit<DrawerProps, 'children'> & PropsWithChildren

export function AppDrawer({ children, ...props }: AppDrawerProps) {
  return (
    <Drawer {...props}>
      <Box sx={{ width: 320, p: 2 }}>{children}</Box>
    </Drawer>
  )
}
