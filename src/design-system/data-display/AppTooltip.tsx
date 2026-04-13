import { Tooltip, type TooltipProps } from '@mui/material'

export type AppTooltipProps = TooltipProps

export function AppTooltip(props: AppTooltipProps) {
  return <Tooltip arrow placement="top" {...props} />
}
