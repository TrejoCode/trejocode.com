import { ExternalLink } from 'lucide-react';
import LegalPage from '../LegalPage';
import { LICENSES } from './Licenses.data';
import { legalStyles as styles } from '../LegalPage/LegalPage.styles';

const Link = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>
    {children}
    <ExternalLink size={16} aria-hidden="true" />
    <span className="sr-only">(se abre en una pestaña nueva)</span>
  </a>
);

const Licenses = () => (
  <LegalPage title="LICENCIAS DE CÓDIGO ABIERTO Y AGRADECIMIENTOS">
    <p className={styles.p}>
      En TrejoCode apostamos al código abierto, el código abierto es software que se crea y distribuye para que multitud
      de equipos y desarrolladores puedan modificar y aportar libremente nuevas características o revisiones para su
      desarrollo y actualización continua. Este sitio Web utiliza código abierto
    </p>
    <h2 className={styles.h3}>Multimedia</h2>
    <ul className={styles.list}>
      {LICENSES.map(({ title, url, author, link }) => (
        <li key={title} className={styles.item}>
          <Link href={url}>{title}</Link>
          <Link href={link}>{author}</Link>
        </li>
      ))}
    </ul>
  </LegalPage>
);

export default Licenses;
