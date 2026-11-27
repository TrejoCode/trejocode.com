import Image from 'next/image';
import { FileText } from 'lucide-react';
import { images } from 'assets/images';
import { CV_URL } from 'config/links';
import { contactCtaStyles as styles } from './ContactCTA.styles';

const ContactCTA = () => (
  <section id="contacto" className={styles.section}>
    <div className={styles.card}>
      <div className={styles.content}>
        <span className={styles.eyebrow}>¡Trabajemos juntos!</span>
        <h2 className={styles.title}>Conversemos</h2>
        <p className={styles.text}>Estoy convencido que seré la respuesta a sus necesidades.</p>
        <div className={styles.actions}>
          <a href="/contacto" className={styles.primaryAction}>
            Ir a contacto
          </a>
          <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={styles.secondaryAction}>
            Descargar CV
            <FileText aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className={styles.figure}>
        <Image src={images.contact} alt="Imagen de referencia de contacto" className={styles.image} />
      </div>
    </div>
  </section>
);

export default ContactCTA;
