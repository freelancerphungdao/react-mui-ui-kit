import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  type DialogProps,
} from '@mui/material'
import type { ReactNode } from 'react'

interface AppDialogProps extends Omit<DialogProps, 'title' | 'content'> {
  title: ReactNode
  body: ReactNode
  actions?: ReactNode
}

export function AppDialog({ title, body, actions, ...props }: AppDialogProps) {
  return (
    <Dialog fullWidth maxWidth="sm" {...props}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>{body}</DialogContent>
      {actions && <DialogActions>{actions}</DialogActions>}
    </Dialog>
  )
}
