const focusRing =
  'rounded-md outline-offset-2 focus-visible:outline-2 max-md:focus-visible:outline-background md:focus-visible:outline-focus';

export const headerStyles = {
  root: 'border-b border-separator',
  bar: 'container mx-auto flex h-20 items-center justify-between',
  logoLink: `flex ${focusRing} focus-visible:outline-focus`,
  logo: 'h-12 w-12 lg:h-16 lg:w-16',

  menuButton: `flex h-11 w-11 items-center justify-center text-foreground ${focusRing} focus-visible:outline-focus md:hidden`,
  closeButton: `flex h-11 w-11 items-center justify-center ${focusRing}`,
  nav: [
    'fixed inset-0 z-50 hidden overflow-y-auto bg-foreground text-background',
    'target:flex target:motion-safe:animate-fade-in',
    'md:static md:z-auto md:flex md:overflow-visible md:bg-transparent md:text-foreground',
  ].join(' '),
  navInner: 'container mx-auto flex flex-col md:mx-0 md:w-auto md:max-w-none md:flex-row md:items-center md:p-0',
  closeBar: 'flex h-20 shrink-0 items-center justify-end md:hidden',
  list: 'flex flex-col items-end md:flex-row md:items-center',
  link: `flex min-h-11 items-center px-0 py-2 text-lg font-semibold ${focusRing} md:px-3 md:text-body-lg md:hover:text-link`,
  socialList: 'mt-2 flex flex-row justify-end md:mt-0 md:ml-2',
  socialLink: `flex h-11 w-11 items-center justify-center ${focusRing}`,
  socialIcon: 'fill-background md:fill-info',
} as const;
