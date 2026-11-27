import { buttonVariants } from '@heroui/react';

const focusRing = 'rounded-md outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus';

export const bannerStyles = {
  hero: 'container mx-auto flex flex-col items-center gap-12 pt-16 pb-8 lg:flex-row lg:pt-20',
  content: 'flex w-full flex-1 flex-col items-center gap-4 text-center lg:items-start lg:text-left',
  title: 'text-4xl leading-tight font-bold tracking-tight text-foreground sm:text-5xl lg:text-display-4',
  highlight: 'text-accent',
  subtitle: 'text-xl font-semibold text-muted lg:text-heading-1',
  actions: 'mt-3 flex flex-wrap justify-center gap-3 lg:justify-start',
  primaryAction: buttonVariants({ variant: 'primary' }),
  secondaryAction: buttonVariants({ variant: 'secondary' }),
  figure: 'flex w-full flex-1 justify-center',
  mockup: 'h-auto w-full max-w-140',
  partners: 'container mx-auto flex flex-col items-center gap-4 pt-4 pb-16',
  partnersHeading: 'flex w-full items-center gap-6',
  partnersLine: 'hidden h-px flex-1 bg-separator md:block',
  partnersText: 'flex-1 text-center md:flex-none text-body font-medium text-muted',
  partnersList: 'flex items-center justify-center gap-10',
  partnerLink: `flex ${focusRing}`,

  partnerLogo: 'h-auto dark:opacity-85 dark:brightness-0 dark:invert',
} as const;
