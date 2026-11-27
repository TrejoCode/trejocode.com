import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import type { TypeProjectCardProps } from './Projects.types';
import { projectCardStyles as styles, tagStyles } from './Projects.styles';

const ProjectCard = ({ image, title, url, description, tags, isExtra }: TypeProjectCardProps) => (
  <article className={`${styles.card} ${isExtra ? styles.cardExtra : ''}`}>
    <Image src={image} alt={`Captura de ${title}`} className={styles.image} />
    <div className={styles.body}>
      <h3>
        {url === '#' ? (
          <span className={styles.title}>{title}</span>
        ) : (
          <a href={url} target="_blank" rel="noopener noreferrer" className={styles.title}>
            {title}
            <ExternalLink size={16} aria-hidden="true" />
            <span className="sr-only">(se abre en una pestaña nueva)</span>
          </a>
        )}
      </h3>
      <p className={styles.description}>{description}</p>
      <ul className={styles.tags}>
        {tags.map(({ type, title: tagTitle }, index) => (
          <li key={index} className={`${styles.tag} ${tagStyles[type]}`}>
            {tagTitle}
          </li>
        ))}
      </ul>
    </div>
  </article>
);

export default ProjectCard;
