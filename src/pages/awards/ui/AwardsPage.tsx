import { useOutletContext } from 'react-router-dom';

import styles from './AwardsPage.module.scss';

interface OutletContext {
  locale: 'ru' | 'tr';
}

const content = {
  ru: {
    eyebrow: 'SULTAN POM',
    title: 'Награды и документы',
    description:
      'Профессиональный опыт, выставочные достижения и документы, подтверждающие нашу деятельность. Здесь мы соберём историю участия в выставках, награды, сертификаты и другие важные достижения SULTAN POM.',
    note: 'Раздел скоро будет доступен',
  },
  tr: {
    eyebrow: 'SULTAN POM',
    title: 'Ödüller ve Belgeler',
    description:
      'Profesyonel deneyimimiz, sergi başarılarımız ve çalışmalarımızı belgeleyen sertifikalar. Bu bölümde SULTAN POM’un sergi katılımlarını, ödüllerini, sertifikalarını ve önemli başarılarını bir araya getireceğiz.',
    note: 'Bu bölüm çok yakında sizlerle',
  },
};

export const AwardsPage = () => {
  const { locale } = useOutletContext<OutletContext>();
  const text = content[locale];

  return (
    <main className={styles.page}>
      <section className={styles.content}>
        <span className={styles.eyebrow}>{text.eyebrow}</span>

        <h1>{text.title}</h1>

        <span className={styles.divider} />

        <p className={styles.description}>{text.description}</p>

        <div className={styles.comingSoon}>
          <span className={styles.line} />
          <p>{text.note}</p>
          <span className={styles.line} />
        </div>

        <span className={styles.signature}>SULTAN POM</span>
      </section>

      <div className={styles.decoration} aria-hidden="true" />
    </main>
  );
};