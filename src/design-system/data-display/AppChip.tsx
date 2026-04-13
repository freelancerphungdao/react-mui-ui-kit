import { Chip, type ChipProps } from '@mui/material'

export type AppChipProps = ChipProps

export function AppChip(props: AppChipProps) {
  return <Chip color="primary" size="small" {...props} />
}
