import { FormHelperText, type FormHelperTextProps } from '@mui/material'

export function AppHelperText(props: FormHelperTextProps) {
  return <FormHelperText sx={{ mx: 0, mt: 0.75 }} {...props} />
}
