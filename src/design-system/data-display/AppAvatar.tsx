import { Avatar, type AvatarProps } from '@mui/material'

export type AppAvatarProps = AvatarProps

export function AppAvatar(props: AppAvatarProps) {
  return <Avatar {...props} />
}
