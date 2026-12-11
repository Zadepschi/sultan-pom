
import { useOutletContext } from 'react-router-dom';
import {
  Award,
  FileText,
  ShieldCheck,
  ChevronRight,
  Trophy,
} from 'lucide-react';
import styles from './AwardsPage.module.scss';

interface OutletContext {
  locale: 'ru' | 'tr';
}

const PLACEHOLDER_IMAGE = '/images/sertifikat/sertifikat.png';
const PLACEHOLDER_IMAGE2 = '/images/sertifikat/winner.png';

const content = {
  ru: {
    eyebrow: 'ДОСТИЖЕНИЯ И ДОКУМЕНТЫ',
    title: 'Награды и документы',
    description:
      'Достижения наших собак и официальные документы питомника подтверждают высокий стандарт, качество и ответственное разведение.',
    categories: [
      'Выставочные достижения',
      'Официальные регистрации',
      'Племенные документы',
      'Ветеринарные сертификаты',
    ],
    achievementsTitle: 'Наши достижения',
    achievements: [
      { title: 'Best of Breed', subtitle: 'Выставочные достижения' },
      { title: 'Чемпионские титулы', subtitle: 'Национальные выставки' },
      { title: 'Победы в группе', subtitle: 'Выставки и конкурсы' },
    ],
    documentsTitle: 'Документы и сертификаты',
    documents: [
      {
        title: 'Сертификат Yeditepe Üniversitesi',
        description: 'Свидетельство о прохождении обучения',
        image: '/images/sertifikat/yeditepe.jpeg',
      },
      {
        title: 'Сертификат UKIFED',
        description: 'Регистрация имени производителя',
        image: '/images/sertifikat/ukifed.jpeg',
      },
      {
        title: 'Документ питомника',
        description: 'Официальные регистрационные документы',
        image: '/images/sertifikat/sertifika.jpeg',
      },
    ],
    note: 'Нажмите на документ, чтобы открыть его в полном размере',
  },

  tr: {
    eyebrow: 'BAŞARILAR VE BELGELER',
    title: 'Ödüller ve Belgeler',
    description:
      'Köpeklerimizin başarıları ve yetiştiriciliğimize ait resmî belgeler; yüksek standartlarımızı, kalite anlayışımızı ve sorumlu yetiştiricilik yaklaşımımızı yansıtır.',
    categories: [
      'Sergi başarıları',
      'Resmî kayıtlar',
      'Soy kütüğü belgeleri',
      'Veteriner sertifikaları',
    ],
    achievementsTitle: 'Başarılarımız',
    achievements: [
      { title: 'Best of Breed', subtitle: 'Sergi başarıları' },
      { title: 'Şampiyonluk unvanları', subtitle: 'Ulusal köpek yarışmaları' },
      { title: 'Grup birincilikleri', subtitle: 'Sergiler ve yarışmalar' },
    ],
    documentsTitle: 'Belgeler ve Sertifikalar',
    documents: [
      {
        title: 'Yeditepe Üniversitesi Sertifikası',
        description: 'Eğitim başarı belgesi',
        image: '/images/sertifikat/yeditepe.jpeg',
      },
      {
        title: 'UKIFED Sertifikası',
        description: 'Yetiştirici isim tescil belgesi',
        image: '/images/sertifikat/ukifed.jpeg',
      },
      {
        title: 'Yetiştirici Belgesi',
        description: 'Resmî kayıt belgeleri',
        image: '/images/sertifikat/sertifika.jpeg',
      },
    ],
    note: 'Belgenin tamamını görüntülemek için üzerine tıklayın',
  },
};

const categoryIcons = [Trophy, Award, FileText, ShieldCheck];

export const AwardsPage = () => {
  const { locale } = useOutletContext<OutletContext>();
  const text = content[locale];

  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>{text.eyebrow}</span>
          <h1>{text.title}</h1>
          <p>{text.description}</p>
        </div>

        <div className={styles.heroImage}>
          <img src={PLACEHOLDER_IMAGE2} alt="SULTAN POM" />
          <span className={styles.imageLabel}>SULTAN POM</span>
        </div>
      </section>

      {/* Categories */}
      <section className={styles.categoryBar} aria-label={text.eyebrow}>
        {text.categories.map((category, index) => {
          const Icon = categoryIcons[index];

          return (
            <div className={styles.category} key={category}>
              <Icon aria-hidden="true" />
              <span>{category}</span>
            </div>
          );
        })}
      </section>

      {/* Achievements */}
      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <span />
          <h2>{text.achievementsTitle}</h2>
          <span />
        </div>

        <div className={styles.achievementGrid}>
          {text.achievements.map((item, index) => (
            <article className={styles.achievementCard} key={item.title}>
              <div className={styles.achievementImage}>
                <img
                  src={PLACEHOLDER_IMAGE}
                  alt={item.title}
                  loading="lazy"
                />
                <span className={styles.cardNumber}>
                  0{index + 1}
                </span>
              </div>

              <div className={styles.achievementCaption}>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Documents */}
      <section
        className={`${styles.section} ${styles.documentsSection}`}
      >
        <div className={styles.sectionHeading}>
          <span />
          <h2>{text.documentsTitle}</h2>
          <span />
        </div>

        <div className={styles.documentGrid}>
          {text.documents.map((item) => (
            <a
              className={styles.documentCard}
              key={item.title}
              href={item.image}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.title} — ${text.note}`}
            >
              <div className={styles.documentPreview}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
              </div>

              <div className={styles.documentText}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <ChevronRight
                className={styles.documentArrow}
                aria-hidden="true"
              />
            </a>
          ))}
        </div>

        <p className={styles.note}>{text.note}</p>
      </section>
    </main>
  );
};
