import { useTranslation } from 'react-i18next';

import styles from './AboutPage.module.scss';

export const AboutPage = () => {
  const { t } = useTranslation();

  return (
    <main className={styles.about}>
      {/* HERO — OWNER AND INTRODUCTION */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <img
            src="/images/about/about.png"
            alt={t('about.ownerImageAlt')}
          />

          <div className={styles.imageLabel}>
            <span>SULTAN POM</span>
            <small>Born to Be Royal</small>
          </div>
        </div>

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            {t('about.heroEyebrow')}
          </span>

          <span className={styles.heroAccent}>
            SULTAN POM
          </span>

          <span className={styles.ownerRole}>
            {t('about.ownerRole')}
          </span>

          <h1>{t('about.ownerName')}</h1>

          <h2>{t('about.heroTitle')}</h2>

          <p>{t('about.heroIntro')}</p>

          <p className={styles.experienceText}>
            {t('about.experience')}
          </p>

          <span className={styles.heroSignature}>
            {t('about.signature')}
          </span>
        </div>
      </section>

      {/* OUR STORY */}
      <section className={styles.story} id="story">
        <div className={styles.storyImage}>
          <img
            src="/images/about/puppies.png"
            alt={t('about.storyImageAlt')}
            loading="lazy"
          />
        </div>

        <div className={styles.storyContent}>
          <span className={styles.eyebrow}>
            {t('about.storyLabel')}
          </span>

          <h2>{t('about.storyTitle')}</h2>

          <span className={styles.divider} />

          <p>{t('about.storyText')}</p>
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className={styles.philosophy} id="philosophy">
        <div className={styles.philosophyImage}>
          <img
            src="/images/dogs/dog-2.png"
            alt={t('about.philosophyImageAlt')}
            loading="lazy"
          />
        </div>

        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {t('about.philosophyLabel')}
          </span>

          <h2>{t('about.philosophyTitle')}</h2>

          <span className={styles.divider} />

          <p>{t('about.philosophyText')}</p>
        </div>
      </section>

      {/* HOME AND GARDEN */}
      <section className={styles.facilities} id="facilities">
        <div className={styles.facilitiesContent}>
          <span className={styles.eyebrow}>
            {t('about.facilitiesLabel')}
          </span>

          <h2>{t('about.facilitiesTitle')}</h2>

          <p>{t('about.facilitiesText')}</p>
        </div>

        <div className={styles.facilitiesImage}>
          <img
            src="/images/about/garden.jpeg"
            alt={t('about.facilitiesImageAlt')}
            loading="lazy"
          />
        </div>
      </section>

      {/* PUPPIES */}
      <section className={styles.puppies} id="puppies">
        <div className={styles.puppiesImage}>
          <img
            src="/images/about/puppies-2.png"
            alt={t('about.puppiesImageAlt')}
            loading="lazy"
          />
        </div>

        <div className={styles.puppiesContent}>
          <span className={styles.eyebrow}>
            {t('about.puppiesLabel')}
          </span>

          <h2>{t('about.puppiesTitle')}</h2>

          <span className={styles.divider} />

          <p>{t('about.puppiesText')}</p>

          <p className={styles.puppiesNote}>
            {t('about.puppiesNote')}
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className={styles.closing}>
        <span>{t('about.signature')}</span>

        <div className={styles.divider} />

        <p>{t('about.closingText')}</p>

        <strong>SULTAN POM</strong>
      </section>
    </main>
  );
};