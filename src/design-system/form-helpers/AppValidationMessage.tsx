import { FormHelperText } from '@mui/material'

interface AppValidationMessageProps {
  message?: string
}

export function AppValidationMessage({ message }: AppValidationMessageProps) {
  if (!message) return null

  return (
    <FormHelperText error sx={{ mx: 0, mt: 0.75 }}>
      {message}
    </FormHelperText>
  )
}
