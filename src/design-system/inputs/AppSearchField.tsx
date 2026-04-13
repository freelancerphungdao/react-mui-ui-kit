import SearchIcon from '@mui/icons-material/Search'
import { InputAdornment, type TextFieldProps } from '@mui/material'
import { AppTextField } from './AppTextField'

export function AppSearchField(props: TextFieldProps) {
  return (
    <AppTextField
      placeholder="Search"
      {...props}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        },
      }}
    />
  )
}
