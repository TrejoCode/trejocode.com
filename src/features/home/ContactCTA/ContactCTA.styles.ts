import { buttonVariants } from '@heroui/react';

export const contactCtaStyles = {
  section: 'py-12 pb-24',
  card: 'container mx-auto flex max-w-250 flex-col overflow-hidden rounded-3xl bg-surface shadow-card md:flex-row md:items-center',
  content: 'flex flex-1 flex-col items-center gap-3 p-8 text-center md:items-start md:p-12 md:text-left',
  eyebrow: 'text-lg font-semibold text-foreground',
  title: 'text-4xl leading-tight font-bold text-foreground lg:text-[40px]',
  text: 'mb-3 text-lg font-semibold text-muted',
  actions: 'flex flex-wrap justify-center gap-3 md:justify-start',
  primaryAction: buttonVariants({ variant: 'primary' }),
  secondaryAction: buttonVariants({ variant: 'secondary' }),
  figure: 'flex flex-1 justify-end self-stretch',
  image: 'h-auto w-full max-w-md object-contain',
} as const;
