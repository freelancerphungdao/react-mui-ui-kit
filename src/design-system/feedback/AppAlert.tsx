import { Alert, type AlertProps } from '@mui/material'

export type AppAlertProps = AlertProps

export function AppAlert(props: AppAlertProps) {
  return <Alert variant="filled" {...props} />
}
