import Image from 'next/image';
import { ChevronRight, FileText } from 'lucide-react';
import { images } from 'assets/images';
import { CV_URL } from 'config/links';
import { PARTNERS } from './Banner.data';
import { bannerStyles as styles } from './Banner.styles';

const Banner = () => (
  <>
    <section id="inicio" className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Hola, soy <span className={styles.highlight}>Trejocode</span>
        </h1>
        <p className={styles.subtitle}>
          Desarrollo aplicaciones Web y móviles.
          <br />
          Rápidas, intuitivas y autoadministrables.
        </p>
        <div className={styles.actions}>
          <a href="#soluciones" className={styles.primaryAction}>
            Conocer más
            <ChevronRight aria-hidden="true" />
          </a>
          <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={styles.secondaryAction}>
            Descargar CV
            <FileText aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className={styles.figure}>
        <Image src={images.banner} alt="Mockup de mis trabajos más recientes" className={styles.mockup} priority />
      </div>
    </section>
    <section aria-labelledby="partners-title" className={styles.partners}>
      <div className={styles.partnersHeading}>
        <span className={styles.partnersLine} />
        <h2 id="partners-title" className={styles.partnersText}>
          Activamente colaborando con las mejores compañías
        </h2>
        <span className={styles.partnersLine} />
      </div>
      <ul className={styles.partnersList}>
        {PARTNERS.map(({ id, name, url, image, width, height }) => (
          <li key={id}>
            <a href={url} target="_blank" rel="noopener noreferrer" className={styles.partnerLink}>
              <Image src={image} width={width} height={height} alt={`Logo de ${name}`} className={styles.partnerLogo} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  </>
);

export default Banner;
