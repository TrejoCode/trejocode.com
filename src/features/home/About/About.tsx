import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { images } from 'assets/images';
import { GOALS, GOALS_YEAR, JOBS } from './About.data';
import { aboutStyles as styles } from './About.styles';

const Braces = ({ children, as: Tag = 'h3' }: { children: string; as?: 'h2' | 'h3' }) => (
  <Tag className={Tag === 'h2' ? styles.title : styles.heading}>
    <span className={styles.brace}>{'{ '}</span>
    {children}
    <span className={styles.brace}>{' }'}</span>
  </Tag>
);

const About = () => (
  <section id="conoceme" className={styles.section}>
    <div className={styles.container}>
      <figure className={styles.figure}>
        <Image src={images.me} alt="Foto de Trejocode" className={styles.photo} />
        <figcaption className={styles.caption}>Me, feliz porque visitas mi Web</figcaption>
      </figure>
      <div className={styles.content}>
        <Braces as="h2">Me: Sergio Alejandro Trejo</Braces>
        <p className={styles.lead}>
          Ingeniero en Software, entusiasta del desarrollo Web, desde Cancún, México{' '}
          <span role="img" aria-label="Playa">
            🏖️
          </span>
        </p>
        <p className={styles.text}>
          Cursé en la Universidad Politécnica de Quintana Roo la Ingeniería en Software de generación 2015 - 2018
        </p>
        <p className={styles.text}>
          He adquirido conocimiento en desarrollo Web, Apps móviles, sistemas operativos y desarrollo de Software en
          general.
        </p>
        <Braces>Empleo</Braces>
        {JOBS.map(({ id, label, company, url, role }) => (
          <p key={id} className={styles.job}>
            <strong className={styles.jobLabel}>{label}:</strong>
            <a href={url} target="_blank" rel="noopener noreferrer" className={styles.jobLink}>
              {company}
              <ExternalLink size={16} aria-hidden="true" />
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
            <span>- {role}</span>
          </p>
        ))}
        <Braces>{GOALS_YEAR}</Braces>
        <ul className={styles.goals}>
          {GOALS.map((goal) => (
            <li key={goal} className={styles.text}>
              - {goal}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default About;
