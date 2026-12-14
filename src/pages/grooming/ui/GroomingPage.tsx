
import { useTranslation } from 'react-i18next';
import {
  Award,
  ArrowUpRight,
  Bath,
  Droplets,
  PawPrint,
  Scissors,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import styles from './GroomingPage.module.scss';

const WHATSAPP_NUMBER = '905305545116';

type ServiceIconType = 'bath' | 'paw' | 'scissors' | 'award' | 'cosmetics';

type GroomingService = {
  icon: ServiceIconType;
  title: string;
  description: string;
};

type ServiceIconProps = {
  type: ServiceIconType;
};

const serviceIcons: Record<ServiceIconType, LucideIcon> = {
  bath: Bath,
  paw: PawPrint,
  scissors: Scissors,
  award: Award,
  cosmetics: Droplets,
};

function ServiceIcon({ type }: ServiceIconProps) {
  const Icon = serviceIcons[type];

  return (
    <Icon
      size={54}
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
}

export const GroomingPage = () => {
  const { t } = useTranslation();

  const services = t('grooming.services', {
    returnObjects: true,
  }) as GroomingService[];

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <div className={styles.groomingPage}>
      {/* INTRODUCTION */}
      <section className={styles.intro}>
        <div className={styles.introImage}>
          <img
            src="/images/home/puppies.png"
            alt={t('grooming.introImageAlt')}
          />
        </div>

        <div className={styles.introContent}>
          <span className={styles.eyebrow}>
            {t('grooming.eyebrow')}
          </span>

          <h1>{t('grooming.title')}</h1>

          <p className={styles.heroSubtitle}>
            {t('grooming.subtitle')}
          </p>

          <p className={styles.heroDescription}>
            {t('grooming.description')}
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryButton}
          >
            {t('grooming.book')}
            <ArrowUpRight
              className={styles.buttonArrow}
              size={18}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section className={styles.services}>
        <div className={styles.sectionHeading}>
          <span className={styles.sectionLabel}>
            <span className={styles.headingLine} />
            {t('grooming.servicesLabel')}
            <span className={styles.headingLine} />
          </span>

          <h2>{t('grooming.servicesTitle')}</h2>

          <p>{t('grooming.servicesDescription')}</p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <article
              className={styles.serviceCard}
              key={service.title}
            >
              <div className={styles.serviceIcon}>
                <ServiceIcon type={service.icon} />
              </div>

              <div className={styles.serviceContent}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.cosmeticsInfo}>
          <div className={styles.cosmeticsIcon}>
            <ServiceIcon type="cosmetics" />
          </div>

          <div className={styles.cosmeticsContent}>
            <h3>{t('grooming.cosmeticsTitle')}</h3>
            <p>{t('grooming.cosmeticsDescription')}</p>
          </div>
        </div>
      </section>

      {/* APPROACH, SHOW PREPARATION AND BOOKING */}
      <section className={styles.experience}>
        <div className={styles.experienceImage}>
          <img
            src="/images/dogs/grooming.jpeg"
            alt={t('grooming.experienceImageAlt')}
            loading="lazy"
          />
        </div>

        <div className={styles.experienceContent}>
          <span className={styles.sectionLabel}>
            {t('grooming.approachLabel')}
          </span>

          <h2>{t('grooming.approachTitle')}</h2>

          <p>{t('grooming.approachText')}</p>

          <div className={styles.showContent}>
            <span className={styles.sectionLabel}>
              {t('grooming.showLabel')}
            </span>

            <h3>{t('grooming.showTitle')}</h3>

            <p>{t('grooming.showText')}</p>
          </div>

          <p className={styles.closingText}>
            {t('grooming.closingText')}
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryButton}
          >
            {t('grooming.book')}
            <ArrowUpRight
              className={styles.buttonArrow}
              size={18}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </a>
        </div>
      </section>
    </div>
  );
};
