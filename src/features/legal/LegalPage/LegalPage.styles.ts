export const legalStyles = {
  root: 'container mx-auto my-16 flex max-w-4xl flex-col gap-4 text-foreground',
  title: 'mb-4 text-3xl leading-tight font-bold lg:text-4xl',
  h3: 'mt-6 text-heading-1 font-bold',
  p: 'text-body-lg leading-8',
  list: 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3',
  item: 'flex flex-col gap-1 rounded-2xl bg-surface p-4 shadow-card',
  link: 'inline-flex min-h-8 items-center gap-1 rounded-md font-medium text-link underline underline-offset-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus',
} as const;
