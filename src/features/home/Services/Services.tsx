import Image from 'next/image';
import SectionHeading from 'components/ui/SectionHeading';
import { SERVICES } from './Services.data';
import { servicesStyles as styles, toneStyles } from './Services.styles';

const Services = () => (
  <section id="soluciones" className={styles.section}>
    <div className={styles.container}>
      <SectionHeading
        title="Hagámoslo"
        description={
          <>
            <strong>¡Trabajemos juntos!</strong> Mi pasión es desarrollar parte del futuro, cuénteme su idea y haré todo
            lo demás.
          </>
        }
      />
      <div className={styles.list}>
        {SERVICES.map(({ id, icon, title, description, btnLabel, techs, tone, video }) => (
          <div key={id} className={styles.row}>
            <div className={styles.media}>
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`Video de ${title}`}
                className={styles.video}
              >
                <source src={video} type="video/mp4" />
              </video>
            </div>
            <article className={styles.card}>
              <div className={`${styles.iconCircle} ${toneStyles[tone].fill}`}>
                <Image src={icon} alt="" className={styles.icon} />
              </div>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.description}>{description}</p>
              <a href="#proyectos" className={`${styles.action} ${toneStyles[tone].fill} ${toneStyles[tone].on}`}>
                {btnLabel}
              </a>
              <div className={styles.divider} />
              <ul className={styles.techs}>
                {techs.map(({ icon: techIcon, alt, invertOnDark }) => (
                  <li key={alt}>
                    <Image
                      src={techIcon}
                      alt={alt}
                      title={alt}
                      width={32}
                      height={32}
                      className={`${styles.tech} ${invertOnDark ? styles.techInvert : ''}`}
                    />
                  </li>
                ))}
              </ul>
            </article>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
