# react-mui-ui-kit

Starter kit for freelancer projects using a clear design-system structure with wrapper components around Material UI.

## Tech Stack

- React `19.2.5`
- TypeScript `6.0.2`
- Vite `6.4.2` (latest stable compatible with current Node runtime)
- Material UI `9.0.0`
- React Hook Form `7.72.1`
- Zod `4.3.6`
- TanStack Table `8.21.3`
- Framer Motion `12.38.0`
- Day.js `1.11.20`

## Run

```bash
pnpm install
pnpm dev
```

## Scripts

```bash
pnpm dev      # Start local development server
pnpm build    # Type-check + production build
pnpm lint     # ESLint
pnpm preview  # Preview production build
pnpm check    # lint + build
```

## Project Structure

```txt
src/
  design-system/
    foundations/      # Theme, colors, typography, spacing, breakpoints
    actions/          # AppButton, AppIconButton, AppMenuActions
    inputs/           # TextField, Select, Checkbox, Radio, Switch, Date, Search
    feedback/         # Loading, Empty, Error, Alert, Snackbar
    overlay/          # Modal, Dialog, Drawer, Popover
    data-display/     # Table, Chip, Badge, Avatar, Tooltip, Card
    form-helpers/     # Form field wrapper, label, helper text, validation
    layout/           # Shared layout blocks for showcase/screens
    pages/            # ComponentShowcasePage (mini storybook style)
  providers/          # App-wide providers (Theme, Date localization)
```

## Component Rules

1. Do not use raw MUI components directly in feature screens if a wrapper exists.
2. Keep props API stable and consistent in wrappers.
3. Put base design decisions in `foundations/theme.ts`, not scattered in pages.
4. Add new wrappers by group folder to keep discoverability high.

## Showcase Page

`ComponentShowcasePage` includes:

- Buttons + menu actions
- Inputs section
- Overlay section (dialog/modal/drawer/popover)
- Data display section + table
- Feedback states
- Form section with RHF + Zod

## Suggested Next Step

When this grows beyond one package, migrate to monorepo layout:

- `packages/ui` for reusable wrappers
- `apps/showcase` for preview app
