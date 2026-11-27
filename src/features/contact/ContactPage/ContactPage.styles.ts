export const contactPageStyles = {
  section: 'container mx-auto my-16 flex flex-col gap-10 text-foreground lg:flex-row',
  info: 'flex w-full flex-col gap-2 lg:w-2/5',
  title: 'mb-2 text-3xl leading-tight font-bold lg:text-display-4',
  lead: 'text-body-lg font-medium text-muted',
  divider: 'my-6 h-px bg-separator',
  infoLabel: 'mt-4 text-body-lg font-semibold',
  infoRow: 'flex items-center gap-2 px-2 text-body-lg font-medium',
  infoLink:
    'rounded-md text-link underline underline-offset-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus',
  card: 'flex w-full flex-col rounded-3xl bg-surface p-6 shadow-card lg:w-3/5 lg:p-8',
  cardTitle: 'text-2xl font-bold',
  cardText: 'text-body-lg font-semibold text-muted',
} as const;
