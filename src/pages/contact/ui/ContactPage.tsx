
import { useTranslation } from 'react-i18next';

import styles from './ContactPage.module.scss';

const PHONE_DISPLAY = '+90 530 554 51 16';
const PHONE_LINK = '905305545116';

const INSTAGRAM_URL = 'https://www.instagram.com/sultanpom/';

const ADDRESS =
  'Kültür Kent Sitesi, 2376 Aydınlık Sokak 3, D Blok, Daire: 2, Güzeloba Mahallesi, Antalya ';

const MAP_URL =
  'https://www.google.com/maps?q=36.868005,30.828784';

const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=36.868005,30.828784&z=17&output=embed';

export const ContactPage = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.contactPage}>
      <section className={styles.contact}>
        <div className={styles.contactContent}>
          <span className={styles.eyebrow}>
            {t('contact.eyebrow')}
          </span>

          <h1>{t('contact.title')}</h1>

          <p className={styles.subtitle}>
            {t('contact.subtitle')}
          </p>

          <p className={styles.description}>
            {t('contact.description')}
          </p>

          <div className={styles.contactDetails}>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>
                {t('contact.phoneLabel')}
              </span>

              <a
                href={`tel:+${PHONE_LINK}`}
                className={styles.contactValue}
              >
                {PHONE_DISPLAY}
              </a>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>
                {t('contact.whatsappLabel')}
              </span>

              <a
                href={`https://wa.me/${PHONE_LINK}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactValue}
              >
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>
                {t('contact.instagramLabel')}
              </span>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactValue}
              >
                @sultanpom <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>
                {t('contact.addressLabel')}
              </span>

              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.addressLink}
              >
                {ADDRESS}
                <span className={styles.addressHint}>
                  {t('contact.addressHint')} ↗
                </span>
              </a>
            </div>
          </div>

          <span className={styles.signature}>
            {t('contact.signature')}
          </span>
        </div>
      </section>

      <section
        className={styles.mapSection}
        aria-labelledby="contact-map-title"
      >
        <div className={styles.mapHeading}>
          <span className={styles.eyebrow}>
            SULTAN POM · ANTALYA
          </span>

          <h2 id="contact-map-title">
            {t('contact.mapTitle')}
          </h2>

          <p>{t('contact.mapNote')}</p>
        </div>

        <div className={styles.mapFrame}>
          <iframe
            title={t('contact.mapTitle')}
            src={MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </div>
  );
};
