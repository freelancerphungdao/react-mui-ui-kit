import { FormControlLabel, Switch, type SwitchProps } from '@mui/material'

interface AppSwitchProps extends Omit<SwitchProps, 'checked' | 'onChange'> {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function AppSwitch({ label, checked, onChange, ...props }: AppSwitchProps) {
  return (
    <FormControlLabel
      control={
        <Switch
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          {...props}
        />
      }
      label={label}
    />
  )
}
