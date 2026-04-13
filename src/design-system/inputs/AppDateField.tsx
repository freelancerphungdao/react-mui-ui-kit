import { DatePicker } from '@mui/x-date-pickers'
import type { Dayjs } from 'dayjs'

interface AppDateFieldProps {
  label?: string
  value: Dayjs | null
  onChange: (value: Dayjs | null) => void
}

export function AppDateField({ label, value, onChange }: AppDateFieldProps) {
  return <DatePicker label={label} value={value} onChange={onChange} />
}
