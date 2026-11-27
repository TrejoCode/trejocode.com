import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { images } from 'assets/images';
import { Icon } from 'components/Icon/Icon';
import { navigationConfig } from 'config/routes';
import { FOOTER_GROUPS } from './Footer.data';
import { footerStyles as styles } from './Footer.styles';

const Footer = () => (
  <footer className={styles.root}>
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Image src={images.bracketWhite} alt="Trejocode logo" className={styles.logo} />
          <span className={styles.heading}>Encuentra más:</span>
          <ul className={styles.socialList}>
            {navigationConfig.socialData.map(({ id, title, url, icon }) => (
              <li key={id}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={`${title} (se abre en una pestaña nueva)`}
                >
                  <Icon
                    name={icon}
                    title={title}
                    width={24}
                    height={24}
                    ariaLabelId={`footer-${title}-icon`}
                    classNames={styles.socialIcon}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {FOOTER_GROUPS.map(({ id, title, links }) => (
          <nav key={id} aria-label={title} className={styles.group}>
            <span className={styles.groupTitle}>{title}</span>
            {links.map(({ id: linkId, label, url, external }) => (
              <a
                key={linkId}
                href={url}
                className={styles.link}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {label}
                {external && (
                  <>
                    <ExternalLink size={16} aria-hidden="true" />
                    <span className="sr-only">(se abre en una pestaña nueva)</span>
                  </>
                )}
              </a>
            ))}
          </nav>
        ))}
      </div>
      <div className={styles.bottom}>© {new Date().getFullYear()} Todos los derechos reservados</div>
    </div>
  </footer>
);

export default Footer;
