import { legalStyles as styles } from './LegalPage.styles';
import type { TypeLegalPageProps } from './LegalPage.types';

const LegalPage = ({ title, children }: TypeLegalPageProps) => (
  <article className={styles.root}>
    <h1 className={styles.title}>{title}</h1>
    {children}
  </article>
);

export default LegalPage;
