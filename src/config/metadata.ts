import type { Metadata, Viewport } from 'next';
import { HOME_DESCRIPTION, HOME_TITLE, OG_IMAGE, SITE_LOCALE, SITE_NAME, SITE_URL, TWITTER_HANDLE } from './site';

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: HOME_TITLE, template: `%s | ${SITE_NAME}` },
  description: HOME_DESCRIPTION,
  authors: { name: SITE_NAME, url: SITE_URL },
  creator: SITE_NAME,
  publisher: SITE_NAME,
  icons: { apple: '/img/icons/apple-touch-icon.png' },
};

type TypeBuildMetadata = {
  path: string;
  description: string;

  title?: string;
};

export const buildMetadata = ({ path, description, title }: TypeBuildMetadata): Metadata => {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : HOME_TITLE;

  return {
    title: title ? title : { absolute: HOME_TITLE },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      creator: TWITTER_HANDLE,
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
};

export const siteViewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#EBF3F5' },
    { media: '(prefers-color-scheme: dark)', color: '#0F1A24' },
  ],
};
