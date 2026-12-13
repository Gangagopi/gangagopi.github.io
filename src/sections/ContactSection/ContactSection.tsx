import { LuArrowUpRight } from 'react-icons/lu';
import { PROFILE } from '../../content/profile';
import { ContactIcon } from '../../components/ContactIcon/ContactIcon';
import { Reveal } from '../../components/Reveal/Reveal';
import styles from './ContactSection.module.css';

export function ContactSection() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal>
          <div className={styles.panel}>
            <div className={styles.copyCol}>
              <span className="section-eyebrow">Contact</span>
              <h2 id="contact-heading" className="section-title">
                {PROFILE.contactHeadline}
              </h2>
              <p className={styles.subcopy}>{PROFILE.contactSubcopy}</p>
            </div>

            <ul className={styles.contactList}>
              {PROFILE.contacts.map((contact) => (
                <li key={contact.id}>
                  <a
                    href={contact.href}
                    target={contact.isExternal ? '_blank' : undefined}
                    rel={contact.isExternal ? 'noopener noreferrer' : undefined}
                    className={styles.contactRow}
                  >
                    <span className={styles.iconCircle} aria-hidden="true">
                      <ContactIcon id={contact.id} className={styles.icon} />
                    </span>
                    <span className={styles.rowText}>
                      <span className={styles.rowLabel}>{contact.label}</span>
                      <span className={styles.rowValue}>{contact.value}</span>
                    </span>
                    <LuArrowUpRight className={styles.arrow} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
