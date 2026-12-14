
import { Link, useOutletContext } from 'react-router-dom';
import {
  Heart,
  Award,
  House,
  PawPrint,
  ArrowRight,
} from 'lucide-react';

import styles from './PuppiesPage.module.scss';

interface OutletContext {
  locale: 'ru' | 'tr';
}

type PuppyStatus = 'available' | 'reserved' | 'sold';

const content = {
  ru: {
    eyebrow: 'НАШИ ЩЕНКИ',
    title: 'Доступные щенки померанского шпица',
    description:
      'Здесь вы найдёте наших малышей, которые ищут любящую семью. Каждый щенок растёт в атмосфере заботы, внимания и любви.',
    heroButton: 'Посмотреть щенков',
    benefits: [
      'Здоровье и ветеринарный контроль',
      'Родословная и документы',
      'Поддержка после переезда',
      'Забота и правильное воспитание',
    ],
    sectionEyebrow: 'ДОСТУПНЫЕ ЩЕНКИ',
    sectionTitle: 'Наши малыши',
    statuses: {
      available: 'Доступен',
      reserved: 'Зарезервирован',
      sold: 'Продан',
    },
    puppies: [
      {
        name: 'Мальчик №1',
        age: '2 месяца',
        image: '/images/puppy/puppy1.jpeg',
        status: 'available' as PuppyStatus,
      },
      {
        name: 'Девочка №2',
        age: '2,5 месяца',
        image: '/images/puppy/puppy2.jpeg',
        status: 'reserved' as PuppyStatus,
      },
      {
        name: 'Мальчик №3',
        age: '3 месяца',
        image: '/images/puppy/puppy3.jpeg',
        status: 'sold' as PuppyStatus,
      },
      {
        name: 'Девочка №4',
        age: '2 месяца',
        image: '/images/puppy/puppy1.jpeg',
        status: 'available' as PuppyStatus,
      },
    ],
    bannerTitle: 'Интересует щенок?',
    bannerDescription:
      'Свяжитесь с нами, чтобы узнать подробности, получить дополнительные фотографии и видео.',
    bannerButton: 'Связаться с нами',
  },

  tr: {
    eyebrow: 'YAVRULARIMIZ',
    title: 'Satılık Pomeranian yavruları',
    description:
      'Burada sevgi dolu bir aile arayan minik dostlarımızı bulabilirsiniz. Her yavrumuz ilgi, sevgi ve özenle büyür.',
    heroButton: 'Yavrularımızı keşfedin',
    benefits: [
      'Sağlık ve veteriner kontrolü',
      'Şecere ve belgeler',
      'Yeni yuvasına taşındıktan sonra destek',
      'Özenli bakım ve doğru yetiştirme',
    ],
    sectionEyebrow: 'YAVRULARIMIZ',
    sectionTitle: 'Minik dostlarımız',
    statuses: {
      available: 'Satılık',
      reserved: 'Rezerve Edildi',
      sold: 'Satıldı',
    },
    puppies: [
      {
        name: 'Erkek Yavru №1',
        age: '2 aylık',
        image: '/images/puppy/puppy1.jpeg',
        status: 'available' as PuppyStatus,
      },
      {
        name: 'Dişi Yavru №2',
        age: '2,5 aylık',
        image: '/images/puppy/puppy2.jpeg',
        status: 'reserved' as PuppyStatus,
      },
      {
        name: 'Erkek Yavru №3',
        age: '3 aylık',
        image: '/images/puppy/puppy3.jpeg',
        status: 'sold' as PuppyStatus,
      },
      {
        name: 'Dişi Yavru №4',
        age: '2 aylık',
        image: '/images/puppy/puppy1.jpeg',
        status: 'available' as PuppyStatus,
      },
    ],
    bannerTitle: 'Yavru mu arıyorsunuz?',
    bannerDescription:
      'Detaylı bilgi, ek fotoğraf ve videolar için bizimle iletişime geçin.',
    bannerButton: 'Bizimle iletişime geçin',
  },
};

const icons = [Heart, Award, House, PawPrint];

export const PuppiesPage = () => {
  const { locale } = useOutletContext<OutletContext>();
  const text = content[locale];

  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            <span />
            {text.eyebrow}
            <span />
          </span>

          <h1>{text.title}</h1>

          <p className={styles.heroDescription}>
            {text.description}
          </p>

          <a href="#puppies" className={styles.heroButton}>
            <PawPrint size={19} />
            {text.heroButton}
            <ArrowRight size={19} />
          </a>
        </div>

        <div className={styles.heroImage}>
          <img
            src="/images/puppy/pushistiki.png"
            alt="Pomeranian puppies"
          />
        </div>
      </section>

      {/* Benefits */}
      <section className={styles.benefits}>
        {text.benefits.map((item, index) => {
          const Icon = icons[index];

          return (
            <div className={styles.benefit} key={item}>
              <Icon size={32} strokeWidth={1.5} />
              <p>{item}</p>
            </div>
          );
        })}
      </section>

      {/* Puppies */}
      <section className={styles.puppies} id="puppies">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            <span />
            {text.sectionEyebrow}
            <span />
          </span>

          <h2>{text.sectionTitle}</h2>
        </div>

        <div className={styles.puppyGrid}>
          {text.puppies.map((puppy, index) => (
            <Link
              to={`/puppies/${index + 1}`}
              className={styles.puppyCard}
              key={puppy.name}
            >
              <div className={styles.puppyImage}>
                <img
                  src={puppy.image}
                  alt={puppy.name}
                  loading="lazy"
                />
              </div>

              <div className={styles.puppyInfo}>
                <div>
                  <h3>{puppy.name}</h3>

                  <p>{puppy.age}</p>

                  <span
                    className={`${styles.status} ${styles[puppy.status]}`}
                  >
                    {text.statuses[puppy.status]}
                  </span>
                </div>

                <span
                  className={styles.cardArrow}
                  aria-hidden="true"
                >
                  <ArrowRight size={21} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact banner */}
      <section className={styles.contactBanner}>
        <div className={styles.bannerIcon}>
          <PawPrint size={38} strokeWidth={1.3} />
        </div>

        <div className={styles.bannerText}>
          <h2>{text.bannerTitle}</h2>
          <p>{text.bannerDescription}</p>
        </div>

        <a href="#puppies" className={styles.bannerButton}>
          {text.bannerButton}
          <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
};
