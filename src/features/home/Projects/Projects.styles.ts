import type { TypeTagType } from './Projects.types';

export const SHOW_ALL_ID = 'show-all-projects';

export const projectsStyles = {
  section: 'py-24',
  container: 'group/projects container mx-auto flex flex-col gap-14',

  showAllWrapper: 'relative flex justify-center',
  checkbox: 'peer sr-only',
  grid: 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-8',

  showAll:
    'inline-flex h-12 cursor-pointer items-center rounded-full bg-accent px-6 text-button font-semibold text-accent-foreground transition-colors hover:bg-accent-hover peer-checked:hidden peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus',
} as const;

export const projectCardStyles = {
  card: 'flex flex-col overflow-hidden rounded-3xl bg-surface shadow-card',

  cardExtra: 'hidden group-has-[#show-all-projects:checked]/projects:flex',
  image: 'h-60 w-full object-cover object-center',
  body: 'flex flex-1 flex-col gap-4 p-6',
  title:
    'inline-flex items-center gap-2 self-start rounded-md text-heading-2 font-bold text-foreground outline-offset-2 transition-colors hover:text-link focus-visible:outline-2 focus-visible:outline-focus',
  description: 'flex-1 text-body leading-6 font-medium text-muted',
  tags: 'flex flex-wrap gap-2',
  tag: 'inline-flex h-7 items-center rounded-lg px-3 text-body font-semibold',
} as const;

export const tagStyles: Record<TypeTagType, string> = {
  web: 'bg-accent text-accent-foreground',
  web3: 'bg-info text-info-foreground',
  design: 'bg-foreground text-background',
  app: 'bg-muted text-background',
  pwa: 'bg-success text-success-foreground',
  backend: 'bg-info-soft text-info-soft-foreground ring-1 ring-info ring-inset',
  infra: 'bg-warning text-warning-foreground',
  open: 'bg-danger text-danger-foreground',
  wordpress: 'bg-default text-default-foreground',
};
