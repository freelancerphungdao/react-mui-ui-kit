import MoreVertIcon from '@mui/icons-material/MoreVert'
import {
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
} from '@mui/material'
import { useState, type MouseEvent, type ReactNode } from 'react'

export interface AppMenuActionItem {
  key: string
  label: string
  icon?: ReactNode
  onClick: () => void
}

interface AppMenuActionsProps {
  items: AppMenuActionItem[]
}

export function AppMenuActions({ items }: AppMenuActionsProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  const open = Boolean(anchorEl)

  const onOpen = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget)
  const onClose = () => setAnchorEl(null)

  return (
    <>
      <IconButton onClick={onOpen} size="small" aria-label="Open actions menu">
        <MoreVertIcon />
      </IconButton>
      <Menu anchorEl={anchorEl} open={open} onClose={onClose}>
        {items.map((item) => (
          <MenuItem
            key={item.key}
            onClick={() => {
              item.onClick()
              onClose()
            }}
          >
            {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
            <ListItemText>{item.label}</ListItemText>
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
