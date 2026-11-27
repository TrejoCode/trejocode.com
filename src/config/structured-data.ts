import { navigationConfig } from './routes';
import { HOME_DESCRIPTION, SITE_LANG, SITE_NAME, SITE_URL } from './site';

const PERSON_ID = `${SITE_URL}/#person`;

export const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: HOME_DESCRIPTION,
      inLanguage: SITE_LANG,
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Sergio Alejandro Trejo',
      alternateName: SITE_NAME,
      url: SITE_URL,
      email: 'hola@trejocode.com',
      jobTitle: 'Ingeniero en Software',
      description: 'Ingeniero en Software, entusiasta del desarrollo Web, desde Cancún, México.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Cancún',
        addressRegion: 'Quintana Roo',
        addressCountry: 'MX',
      },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Politécnica de Quintana Roo' },
      knowsAbout: ['Desarrollo Web', 'Diseño Web', 'Aplicaciones móviles', 'Progressive Web Apps', 'React', 'Next.js'],
      sameAs: navigationConfig.socialData.map(({ url }) => url),
    },
  ],
};
