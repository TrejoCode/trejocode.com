import type { TypeFooterGroup } from './Footer.types';

export const FOOTER_GROUPS: TypeFooterGroup[] = [
  {
    id: 1,
    title: 'Enlaces útiles',
    links: [
      { id: 1, label: 'Mapa del sitio', url: '/sitemap.xml', external: true },
      { id: 2, label: 'Privacidad y Políticas', url: '/politicas' },
      { id: 3, label: 'Proyectos en GitHub', url: 'https://github.com/trejocode', external: true },
      { id: 4, label: 'Mentorías personalizadas', url: 'https://bit.ly/4cwF9xC', external: true },
    ],
  },
  {
    id: 2,
    title: 'Soporte',
    links: [
      { id: 1, label: 'Contacto', url: '/contacto' },
      { id: 2, label: 'Licencias de código abierto', url: '/licencias' },
    ],
  },
];
