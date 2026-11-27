import type { TypeServiceTone } from './Services.types';

export const servicesStyles = {
  section: 'pt-24 pb-12',
  container: 'container mx-auto flex flex-col gap-16 lg:gap-20',
  list: 'flex flex-col gap-16 lg:gap-24',
  row: 'flex flex-col gap-8 lg:flex-row lg:items-start',
  media: 'flex-1 overflow-hidden rounded-3xl bg-surface-secondary leading-none shadow-card lg:sticky lg:top-4',
  video: 'block h-auto w-full',
  card: 'flex flex-1 flex-col gap-5 rounded-3xl bg-surface p-6 shadow-card md:p-10',
  iconCircle: 'flex h-14 w-14 items-center justify-center rounded-full',
  icon: 'h-8 w-8 dark:brightness-0',
  title: 'text-4xl leading-tight font-bold text-foreground lg:text-title',
  description: 'text-body-lg font-medium text-muted',
  action:
    'inline-flex h-12 items-center self-start rounded-full px-6 text-button font-semibold outline-offset-2 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-focus',
  divider: 'h-px bg-separator',
  techs: 'grid grid-cols-[repeat(auto-fill,minmax(40px,1fr))] gap-x-2 gap-y-4',
  tech: 'h-8 w-8',
  techInvert: 'dark:invert',
} as const;

export const toneStyles: Record<TypeServiceTone, { fill: string; on: string }> = {
  accent: { fill: 'bg-accent', on: 'text-accent-foreground' },
  info: { fill: 'bg-info', on: 'text-info-foreground' },
  foreground: { fill: 'bg-foreground', on: 'text-background' },
  muted: { fill: 'bg-muted', on: 'text-background' },
};
