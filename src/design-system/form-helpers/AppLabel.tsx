import { FormLabel, type FormLabelProps } from '@mui/material'

export function AppLabel(props: FormLabelProps) {
  return <FormLabel sx={{ mb: 0.5, fontWeight: 600 }} {...props} />
}
