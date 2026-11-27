import type { MetadataRoute } from 'next';
import { SITE_LANG, SITE_NAME } from 'config/site';

export const dynamic = 'force-static';

const icon = (size: number, purpose: 'any' | 'maskable' = 'any') => ({
  src: purpose === 'maskable' ? `/img/icons/icon-maskable-${size}.png` : `/img/icons/icon-${size}.png`,
  sizes: `${size}x${size}`,
  type: 'image/png',
  purpose,
});

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: `${SITE_NAME} - Desarrollo de aplicaciones Web y móviles`,
    short_name: SITE_NAME,
    description: 'Desarrollo y diseño web, Progressive Web Apps y apps móviles desde Cancún.',
    lang: SITE_LANG,
    dir: 'ltr',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#EBF3F5',
    theme_color: '#EBF3F5',
    categories: ['business', 'productivity', 'developer'],
    icons: [
      icon(32),
      icon(48),
      icon(96),
      icon(144),
      icon(192),
      icon(512),
      icon(192, 'maskable'),
      icon(512, 'maskable'),
    ],
    shortcuts: [{ name: 'Contacto', short_name: 'Contacto', url: '/contacto', icons: [icon(96)] }],
  };
}
