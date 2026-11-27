const focusRing = 'rounded-md outline-offset-2 focus-visible:outline-2 focus-visible:outline-footer-foreground';

export const footerStyles = {
  root: 'bg-footer text-footer-foreground',
  container: 'container mx-auto flex flex-col gap-6 pt-12 pb-8',
  top: 'flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-between',
  brand: 'flex flex-col items-center gap-4 md:items-start',
  logo: 'h-14 w-14 lg:h-16 lg:w-16',
  heading: 'text-lg font-semibold',
  socialList: 'flex flex-row gap-1',
  socialLink: `flex h-11 w-11 items-center justify-center ${focusRing}`,
  socialIcon: 'fill-footer-foreground',
  group: 'flex flex-col items-center gap-1 md:items-start',
  groupTitle: 'mb-2 text-lg font-semibold',
  link: `inline-flex min-h-8 items-center gap-1 border-b-2 border-transparent text-base font-medium hover:border-dashed hover:border-current ${focusRing}`,
  bottom: 'border-t border-footer-line pt-6 text-center text-body font-medium',
} as const;
