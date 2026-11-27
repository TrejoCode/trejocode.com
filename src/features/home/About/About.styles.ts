export const aboutStyles = {
  section: 'bg-surface py-24',
  container: 'container mx-auto flex flex-col items-center gap-14 lg:flex-row',
  figure: 'flex w-full max-w-md flex-col items-center gap-2 lg:flex-1',
  photo: 'h-auto w-full rounded-3xl',
  caption: 'text-body font-medium text-muted',
  content: 'flex w-full flex-col gap-4 lg:flex-[1.4]',
  title: 'mb-2 text-3xl leading-tight font-bold text-foreground lg:text-4xl',
  heading: 'mt-2 text-heading-1 font-bold text-foreground',
  brace: 'text-info',
  lead: 'text-body-lg font-semibold text-foreground lg:text-lg',
  text: 'text-body-lg font-medium text-foreground lg:text-lg',
  job: 'flex flex-wrap items-center gap-x-1 text-body-lg font-medium text-foreground lg:text-lg',
  jobLabel: 'font-semibold',
  jobLink:
    'inline-flex min-h-8 items-center gap-1 rounded-md font-medium text-link underline underline-offset-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus',
  goals: 'flex flex-col gap-2',
} as const;
