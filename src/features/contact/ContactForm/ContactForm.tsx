'use client';

import { Toaster } from 'sonner';
import { Send } from 'lucide-react';
import { Button } from '@heroui/react';
import HCaptcha from '@hcaptcha/react-hcaptcha';
import { useContactForm } from './useContactForm';
import { contactFormStyles as styles } from './ContactForm.styles';

const ContactForm = () => {
  const { loading, setCaptcha, handleSubmit } = useContactForm();

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="fullName" className={styles.label}>
        <span className={styles.labelText}>Nombre completo:</span>
        <input
          required
          type="text"
          id="fullName"
          name="fullName"
          minLength={4}
          maxLength={64}
          autoComplete="name"
          placeholder="Escribe tu nombre"
          className={styles.input}
        />
      </label>
      <label htmlFor="email" className={styles.label}>
        <span className={styles.labelText}>Correo electrónico:</span>
        <input
          required
          id="email"
          type="email"
          name="email"
          minLength={4}
          maxLength={128}
          autoComplete="email"
          placeholder="Escribe tu correo electrónico"
          className={styles.input}
        />
      </label>
      <label htmlFor="message" className={styles.label}>
        <span className={styles.labelText}>Mensaje:</span>
        <textarea
          required
          rows={4}
          id="message"
          name="message"
          maxLength={500}
          placeholder="¿En qué puedo ayudarte?"
          className={styles.textarea}
        />
      </label>
      <HCaptcha
        sitekey={process.env.NEXT_PUBLIC_HCAPTCHA!}
        onVerify={() => setCaptcha(true)}
        onExpire={() => setCaptcha(false)}
        onError={() => setCaptcha(false)}
      />
      <div className={styles.actions}>
        <Button type="submit" variant="primary" isPending={loading}>
          Enviar mensaje
          {!loading && <Send aria-hidden="true" />}
        </Button>
      </div>
      <Toaster position="top-right" />
    </form>
  );
};

export default ContactForm;
