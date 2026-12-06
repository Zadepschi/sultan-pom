import { useOutletContext } from 'react-router-dom';

import styles from './PuppiesPage.module.scss';

interface OutletContext {
  locale: 'ru' | 'tr';
}

const content = {
  ru: {
    eyebrow: 'SULTAN POM',
    title: 'Наши щенки',
    description:
      'Каждый малыш SULTAN POM растёт в атмосфере любви, заботы и внимания. Мы готовим наших щенков к встрече с будущими семьями и стремимся найти для каждого из них самый лучший дом.',
    note: 'Совсем скоро здесь появятся наши малыши',
  },
  tr: {
    eyebrow: 'SULTAN POM',
    title: 'Yavrularımız',
    description:
      'SULTAN POM yavrularının her biri sevgi, özen ve ilgiyle büyür. Yavrularımızı yeni aileleriyle buluşmaya hazırlıyor ve her biri için en güzel yuvayı bulmayı hedefliyoruz.',
    note: 'Çok yakında yavrularımız burada olacak',
  },
};

export const PuppiesPage = () => {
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