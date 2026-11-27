import { sectionHeadingStyles as styles } from './SectionHeading.styles';
import type { TypeSectionHeadingProps } from './SectionHeading.types';

const SectionHeading = ({ title, description }: TypeSectionHeadingProps) => (
  <div className={styles.root}>
    <h2 className={styles.title}>
      <span className={styles.cursor} aria-hidden="true">
        _
      </span>
      {title}
    </h2>
    {description && <p className={styles.description}>{description}</p>}
  </div>
);

export default SectionHeading;
