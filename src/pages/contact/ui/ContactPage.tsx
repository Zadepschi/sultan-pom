
import { useTranslation } from 'react-i18next';
import {
  Phone,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';

import {
  FaWhatsapp,
  FaInstagram,
} from 'react-icons/fa';

import styles from './ContactPage.module.scss';

const PHONE_DISPLAY = '+90 530 554 51 16';
const PHONE_LINK = '905305545116';

const INSTAGRAM_URL = 'https://www.instagram.com/sultanpom/';

const ADDRESS =
  'Kültür Kent Sitesi, 2376 Aydınlık Sokak 3, D Blok, Daire: 2, Güzeloba Mahallesi, Antalya';

// Прямая ссылка на карточку SultanPom в Google Maps
const MAP_URL =
  'https://www.google.com/maps/place/SultanPom/@36.8673413,30.8291776,615m/data=!3m1!1e3!4m6!3m5!1s0x2cd89a80c60b3b19:0x4691a5bfee80e400!8m2!3d36.8679967!4d30.8287873!16s%2Fg%2F11ty76jtvb';

// Встроенная карта
const MAP_EMBED_URL =
  'https://www.google.com/maps?cid=5085027698036761600&output=embed';

export const ContactPage = () => {
  const { t } = useTranslation();

  return (
    <main className={styles.contactPage}>
      <section className={styles.contact}>
        <div className={styles.contactContent}>

          <div className={styles.dogWatermark} aria-hidden="true">
            <img
              src="/images/contacts/booContact.png"
              alt="Pomeranian"
            />
          </div>

          <div className={styles.intro}>
            <span className={styles.eyebrow}>
              {t('contact.eyebrow')}
            </span>

            <h1>{t('contact.title')}</h1>

            <p className={styles.subtitle}>
              {t('contact.subtitle')}
            </p>

            <span className={styles.goldLine} />

            <p className={styles.description}>
              {t('contact.description')}
            </p>
          </div>

          <div className={styles.contactDetails}>

            {/* Phone */}
            <a
              href={`tel:+${PHONE_LINK}`}
              className={styles.contactCard}
            >
              <span className={styles.contactIcon}>
                <Phone />
              </span>

              <span className={styles.contactInfo}>
                <span className={styles.contactLabel}>
                  {t('contact.phoneLabel')}
                </span>

                <span className={styles.contactValue}>
                  {PHONE_DISPLAY}
                </span>
              </span>

              <ArrowUpRight className={styles.cardArrow} />
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${PHONE_LINK}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <span className={styles.contactIcon}>
                <FaWhatsapp />
              </span>

              <span className={styles.contactInfo}>
                <span className={styles.contactLabel}>
                  {t('contact.whatsappLabel')}
                </span>

                <span className={styles.contactValue}>
                  WhatsApp
                </span>
              </span>

              <ArrowUpRight className={styles.cardArrow} />
            </a>

            {/* Instagram */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <span className={styles.contactIcon}>
                <FaInstagram />
              </span>

              <span className={styles.contactInfo}>
                <span className={styles.contactLabel}>
                  {t('contact.instagramLabel')}
                </span>

                <span className={styles.contactValue}>
                  @sultanpom
                </span>
              </span>

              <ArrowUpRight className={styles.cardArrow} />
            </a>

            {/* Address */}
            <div className={styles.addressCard}>
              <div className={styles.addressTop}>
                <span className={styles.addressIcon}>
                  <MapPin />
                </span>

                <div className={styles.addressInfo}>
                  <span className={styles.contactLabel}>
                    {t('contact.addressLabel')}
                  </span>

                  <p className={styles.addressText}>
                    {ADDRESS}
                  </p>
                </div>
              </div>

              {/* Open Google Maps business profile */}
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapLink}
              >
                <span>
                  <MapPin size={17} />
                  {t('contact.addressHint')}
                </span>

                <ArrowUpRight size={19} />
              </a>
            </div>
          </div>

          <span className={styles.signature}>
            {t('contact.signature')}
          </span>
        </div>
      </section>

      {/* Google Maps */}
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
    </main>
  );
};
