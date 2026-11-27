import { Menu, X } from 'lucide-react';
import { Icon } from 'components/Icon/Icon';
import { headerStyles as styles } from './Header.styles';
import type { TypeNavMenuProps } from './Header.types';

const MENU_ID = 'menu';

const NavMenu = ({ navigation, social }: TypeNavMenuProps) => (
  <>
    <a href={`#${MENU_ID}`} className={styles.menuButton} aria-label="Abrir menú de navegación">
      <Menu size={28} aria-hidden="true" />
    </a>
    <nav id={MENU_ID} aria-label="Principal" className={styles.nav}>
      <div className={styles.navInner}>
        <div className={styles.closeBar}>
          <a href="#" className={styles.closeButton} aria-label="Cerrar menú de navegación">
            <X size={28} aria-hidden="true" />
          </a>
        </div>
        <ul className={styles.list}>
          {navigation.map(({ id, title, url }) => (
            <li key={id}>
              <a href={url} className={styles.link}>
                {title}
              </a>
            </li>
          ))}
        </ul>
        <ul className={styles.socialList}>
          {social.map(({ id, title, url, icon }) => (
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
                  ariaLabelId={`${title}-icon`}
                  classNames={styles.socialIcon}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  </>
);

export default NavMenu;
