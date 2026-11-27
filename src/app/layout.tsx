import Script from 'next/script';
import { SITE_LANG } from 'config/site';
import { fontConfig } from 'config/fonts';
import Header from 'components/layout/Header';
import Footer from 'components/layout/Footer';
import SkipLink, { MAIN_ID } from 'components/layout/SkipLink';
import { siteMetadata, siteViewport } from 'config/metadata';
import './globals.css';

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={SITE_LANG} className={fontConfig.globalFont.variable}>
      <body className="max-md:has-[#menu:target]:overflow-hidden">
        <SkipLink />
        <Header />
        <main id={MAIN_ID} tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <Script data-account="cr2XyIS2q3" src="https://cdn.userway.org/widget.js" />
      </body>
    </html>
  );
}
