import { skipLinkStyles as styles } from './SkipLink.styles';

export const MAIN_ID = 'contenido';

const SkipLink = () => (
  <a href={`#${MAIN_ID}`} className={styles.link}>
    Saltar al contenido
  </a>
);

export default SkipLink;
