import { Stack, type StackProps } from '@mui/material'
import type { ReactNode } from 'react'
import { AppHelperText } from './AppHelperText'
import { AppLabel } from './AppLabel'
import { AppValidationMessage } from './AppValidationMessage'

interface AppFormFieldProps extends StackProps {
  label?: string
  helperText?: string
  errorMessage?: string
  children: ReactNode
}

export function AppFormField({
  label,
  helperText,
  errorMessage,
  children,
  ...stackProps
}: AppFormFieldProps) {
  return (
    <Stack spacing={0.5} {...stackProps}>
      {label && <AppLabel>{label}</AppLabel>}
      {children}
      {helperText && !errorMessage && <AppHelperText>{helperText}</AppHelperText>}
      <AppValidationMessage message={errorMessage} />
    </Stack>
  )
}
