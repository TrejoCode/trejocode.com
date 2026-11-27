import ContactForm from '../ContactForm';
import { CONTACT_INFO } from './ContactPage.data';
import { contactPageStyles as styles } from './ContactPage.styles';

const ContactPage = () => (
  <section className={styles.section}>
    <div className={styles.info}>
      <h1 className={styles.title}>Contáctame</h1>
      <p className={styles.lead}>Estoy convencido que seré la respuesta a sus necesidades.</p>
      <div className={styles.divider} />
      {CONTACT_INFO.map((item) => (
        <div key={item.id}>
          <span className={styles.infoLabel}>{item.label}</span>
          <div className={styles.infoRow}>
            <item.icon size={16} aria-hidden="true" />
            {'url' in item ? (
              <a href={item.url} className={styles.infoLink}>
                {item.text}
              </a>
            ) : (
              <span>{item.text}</span>
            )}
          </div>
        </div>
      ))}
    </div>
    <div className={styles.card}>
      <h2 className={styles.cardTitle}>¿Cómo puedo ayudarte?</h2>
      <p className={styles.cardText}>Ayúdame un poco, tu información estará protegida en todo momento</p>
      <ContactForm />
    </div>
  </section>
);

export default ContactPage;
