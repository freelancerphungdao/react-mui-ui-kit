import { Box, Modal, type ModalProps } from '@mui/material'
import type { PropsWithChildren } from 'react'

type AppModalProps = Omit<ModalProps, 'children'> & PropsWithChildren

export function AppModal({ children, ...props }: AppModalProps) {
  return (
    <Modal {...props}>
      <Box
        sx={{
          width: { xs: '90%', sm: 480 },
          p: 3,
          borderRadius: 3,
          bgcolor: 'background.paper',
          mx: 'auto',
          mt: '10vh',
          boxShadow: 24,
        }}
      >
        {children}
      </Box>
    </Modal>
  )
}
