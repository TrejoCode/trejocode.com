import Link from 'next/link';
import Image from 'next/image';
import NavMenu from './NavMenu';
import { navigationConfig } from 'config/routes';
import { headerStyles as styles } from './Header.styles';
import ImageBracket from 'assets/images/common/brackets.svg';

const Header = () => (
  <header className={styles.root}>
    <div className={styles.bar}>
      <Link href="/" title="Ir a la página de inicio" className={styles.logoLink}>
        <Image src={ImageBracket} alt="Trejocode logo" className={styles.logo} priority />
      </Link>
      <NavMenu navigation={navigationConfig.navigationData} social={navigationConfig.socialData} />
    </div>
  </header>
);

export default Header;
