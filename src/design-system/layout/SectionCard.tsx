import { Paper, Stack, Typography, type PaperProps } from '@mui/material'
import type { PropsWithChildren } from 'react'

type SectionCardProps = PropsWithChildren<
  {
    title: string
    subtitle?: string
  } & PaperProps
>

export function SectionCard({ title, subtitle, children, ...paperProps }: SectionCardProps) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5 }} {...paperProps}>
      <Stack spacing={2}>
        <div>
          <Typography variant="h2">{title}</Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          )}
        </div>
        {children}
      </Stack>
    </Paper>
  )
}
