import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import {
  Box,
  Divider,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import { createColumnHelper } from '@tanstack/react-table'
import { motion } from 'framer-motion'
import { useMemo, useState, type MouseEvent } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import dayjs, { type Dayjs } from 'dayjs'
import { z } from 'zod'
import { AppButton } from '../actions/AppButton'
import { AppIconButton } from '../actions/AppIconButton'
import { AppMenuActions } from '../actions/AppMenuActions'
import { AppAvatar } from '../data-display/AppAvatar'
import { AppBadge } from '../data-display/AppBadge'
import { AppCard } from '../data-display/AppCard'
import { AppChip } from '../data-display/AppChip'
import { AppTable } from '../data-display/AppTable'
import { AppTooltip } from '../data-display/AppTooltip'
import { AppAlert } from '../feedback/AppAlert'
import { AppEmptyState } from '../feedback/AppEmptyState'
import { AppErrorState } from '../feedback/AppErrorState'
import { AppLoading } from '../feedback/AppLoading'
import { AppSnackbar } from '../feedback/AppSnackbar'
import { AppFormField } from '../form-helpers/AppFormField'
import { AppCheckbox } from '../inputs/AppCheckbox'
import { AppDateField } from '../inputs/AppDateField'
import { AppRadio } from '../inputs/AppRadio'
import { AppSearchField } from '../inputs/AppSearchField'
import { AppSelect } from '../inputs/AppSelect'
import { AppSwitch } from '../inputs/AppSwitch'
import { AppTextField } from '../inputs/AppTextField'
import { SectionCard } from '../layout/SectionCard'
import { AppDialog } from '../overlay/AppDialog'
import { AppDrawer } from '../overlay/AppDrawer'
import { AppModal } from '../overlay/AppModal'
import { AppPopover } from '../overlay/AppPopover'

const formSchema = z.object({
  fullName: z.string().min(2, 'Please enter at least 2 characters'),
  email: z.email('Please enter a valid email'),
  role: z.enum(['designer', 'developer', 'pm']),
})

type FormSchema = z.infer<typeof formSchema>

type DemoUser = {
  name: string
  role: string
  status: 'Active' | 'Invited'
}

const demoUsers: DemoUser[] = [
  { name: 'Linh Nguyen', role: 'Designer', status: 'Active' },
  { name: 'An Tran', role: 'Frontend Dev', status: 'Invited' },
  { name: 'Huy Le', role: 'Product Owner', status: 'Active' },
]
const columnHelper = createColumnHelper<DemoUser>()

export function ComponentShowcasePage() {
  const [selectValue, setSelectValue] = useState('team')
  const [checked, setChecked] = useState(true)
  const [switchOn, setSwitchOn] = useState(false)
  const [radioValue, setRadioValue] = useState('draft')
  const [searchValue, setSearchValue] = useState('')
  const [dateValue, setDateValue] = useState<Dayjs | null>(dayjs())

  const [dialogOpen, setDialogOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [popoverAnchor, setPopoverAnchor] = useState<HTMLElement | null>(null)
  const [snackbarOpen, setSnackbarOpen] = useState(false)

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      role: 'developer',
    },
  })

  const columns = useMemo(
    () => [
      columnHelper.accessor('name', {
        header: 'Name',
      }),
      columnHelper.accessor('role', {
        header: 'Role',
      }),
      columnHelper.accessor('status', {
        header: 'Status',
        cell: (info) => (
          <AppChip
            label={info.getValue()}
            color={info.getValue() === 'Active' ? 'success' : 'warning'}
          />
        ),
      }),
    ],
    [],
  )

  const onOpenPopover = (event: MouseEvent<HTMLElement>) => {
    setPopoverAnchor(event.currentTarget)
  }

  const onClosePopover = () => {
    setPopoverAnchor(null)
  }

  const onSubmit = () => {
    setSnackbarOpen(true)
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: 4,
        px: { xs: 2, md: 4 },
        background:
          'radial-gradient(circle at top left, rgba(11,114,133,0.16), transparent 40%), radial-gradient(circle at top right, rgba(245,159,0,0.16), transparent 36%), #F3F7F8',
      }}
    >
      <Stack spacing={3} sx={{ maxWidth: 1200, mx: 'auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Typography variant="h1">Design System Preview</Typography>
          <Typography variant="body1" color="text.secondary">
            React + MUI wrapper components with unified props and consistent styling.
          </Typography>
        </motion.div>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <SectionCard
              title="Actions"
              subtitle="Button, IconButton, and Menu actions"
            >
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: 'center', flexWrap: 'wrap' }}
              >
                <AppButton startIcon={<AddIcon />}>Primary Action</AppButton>
                <AppButton variant="outlined">Secondary</AppButton>
                <AppIconButton tooltip="Delete item" aria-label="Delete item">
                  <DeleteIcon />
                </AppIconButton>
                <AppMenuActions
                  items={[
                    { key: 'edit', label: 'Edit', onClick: () => {} },
                    { key: 'archive', label: 'Archive', onClick: () => {} },
                  ]}
                />
              </Stack>
            </SectionCard>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <SectionCard
              title="Feedback"
              subtitle="Loading, empty, error, alert, snackbar"
            >
              <Stack spacing={1.5}>
                <AppLoading label="Syncing client data" />
                <AppAlert severity="info">This is an info alert from AppAlert.</AppAlert>
                <AppButton variant="outlined" onClick={() => setSnackbarOpen(true)}>
                  Open Snackbar
                </AppButton>
              </Stack>
            </SectionCard>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <SectionCard
              title="Inputs"
              subtitle="TextField, Select, Checkbox, Radio, Switch, Date field, Search"
            >
              <Grid container spacing={1.5}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <AppTextField label="Project name" placeholder="UI Kit 2026" />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <AppSelect
                    value={selectValue}
                    onChange={setSelectValue}
                    options={[
                      { value: 'team', label: 'Team project' },
                      { value: 'solo', label: 'Solo project' },
                    ]}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <AppSearchField
                    value={searchValue}
                    onChange={(event) => setSearchValue(event.target.value)}
                    placeholder="Search components"
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Stack direction="row" spacing={2}>
                    <AppCheckbox
                      label="Enable notifications"
                      checked={checked}
                      onChange={setChecked}
                    />
                    <AppSwitch
                      label="Compact mode"
                      checked={switchOn}
                      onChange={setSwitchOn}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                    <AppRadio
                      value={radioValue}
                      onChange={setRadioValue}
                      options={[
                        { value: 'draft', label: 'Draft' },
                        { value: 'published', label: 'Published' },
                      ]}
                    />
                    <AppDateField
                      label="Start date"
                      value={dateValue}
                      onChange={setDateValue}
                    />
                  </Stack>
                </Grid>
              </Grid>
            </SectionCard>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <SectionCard title="Overlay" subtitle="Modal, Dialog, Drawer, Popover">
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                <AppButton onClick={() => setDialogOpen(true)}>Open Dialog</AppButton>
                <AppButton variant="outlined" onClick={() => setModalOpen(true)}>
                  Open Modal
                </AppButton>
                <AppButton variant="outlined" onClick={() => setDrawerOpen(true)}>
                  Open Drawer
                </AppButton>
                <AppButton variant="text" onClick={onOpenPopover}>
                  Open Popover
                </AppButton>
              </Stack>
            </SectionCard>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <SectionCard title="Data Display" subtitle="Table, Chip, Badge, Avatar, Tooltip, Card">
              <Stack spacing={1.5}>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                  <AppBadge badgeContent={4}>
                    <AppAvatar>DN</AppAvatar>
                  </AppBadge>
                  <AppChip label="Pro Plan" />
                  <AppTooltip title="Component metadata">
                    <InfoOutlinedIcon color="info" />
                  </AppTooltip>
                </Stack>
                <AppCard
                  headerTitle="Quick Card"
                  body="This card wraps MUI Card with a consistent API."
                />
              </Stack>
            </SectionCard>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <SectionCard title="Table" subtitle="AppTable powered by TanStack Table">
              <AppTable columns={columns} data={demoUsers} />
            </SectionCard>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <SectionCard title="States" subtitle="Empty state and Error state">
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <AppEmptyState
                    title="No invoices yet"
                    description="Create your first invoice to populate this list."
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <AppErrorState
                    description="Network connection failed while loading data."
                    onRetry={() => {}}
                  />
                </Grid>
              </Grid>
            </SectionCard>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <SectionCard title="Form Section" subtitle="React Hook Form + Zod validation">
              <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={1.5}>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <AppFormField label="Full name" errorMessage={errors.fullName?.message}>
                      <AppTextField placeholder="Nguyen Van A" {...register('fullName')} />
                    </AppFormField>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <AppFormField label="Email" errorMessage={errors.email?.message}>
                      <AppTextField placeholder="hello@domain.com" {...register('email')} />
                    </AppFormField>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <AppFormField label="Role" errorMessage={errors.role?.message}>
                      <Controller
                        control={control}
                        name="role"
                        render={({ field }) => (
                          <AppSelect
                            value={field.value}
                            onChange={field.onChange}
                            options={[
                              { value: 'designer', label: 'Designer' },
                              { value: 'developer', label: 'Developer' },
                              { value: 'pm', label: 'Project Manager' },
                            ]}
                          />
                        )}
                      />
                    </AppFormField>
                  </Grid>
                </Grid>
                <Divider sx={{ my: 2 }} />
                <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
                  <AppButton type="submit">Submit Form</AppButton>
                </Stack>
              </Box>
            </SectionCard>
          </Grid>
        </Grid>
      </Stack>

      <AppDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Confirm publish"
        body="Do you want to publish this version to the client workspace?"
        actions={
          <>
            <AppButton variant="text" onClick={() => setDialogOpen(false)}>
              Cancel
            </AppButton>
            <AppButton onClick={() => setDialogOpen(false)}>Publish</AppButton>
          </>
        }
      />

      <AppModal open={modalOpen} onClose={() => setModalOpen(false)}>
        <Typography variant="h3">Project note</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          This is a custom AppModal wrapper for reusable UI patterns.
        </Typography>
      </AppModal>

      <AppDrawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Typography variant="h3">Drawer Content</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Use this drawer for contextual editing or side panel forms.
        </Typography>
      </AppDrawer>

      <AppPopover
        open={Boolean(popoverAnchor)}
        anchorEl={popoverAnchor}
        onClose={onClosePopover}
      >
        <Typography variant="body2">Popover content from AppPopover.</Typography>
      </AppPopover>

      <AppSnackbar
        open={snackbarOpen}
        message="Saved successfully"
        onClose={() => setSnackbarOpen(false)}
      />
    </Box>
  )
}
