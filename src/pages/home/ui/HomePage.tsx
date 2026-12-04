import { useOutletContext } from 'react-router-dom';
import type { LayoutContext } from '../../../app/router/AppLayout';
import styles from './HomePage.module.scss';

const content = {
  ru: {
    eyebrow: 'МИР ПОМЕРАНСКИХ ШПИЦЕВ',
    title: 'Рождены быть',
    accent: 'королевскими',
    description:
      'Добро пожаловать в SULTAN POM — мир очаровательных померанских шпицев, красоты, заботы и благородного характера.',
    primary: 'Посмотреть щенков',
    secondary: 'О питомнике',

    aboutEyebrow: 'О SULTAN POM',
    aboutTitle: 'Красота в каждой детали',
    aboutText:
      'SULTAN POM — пространство, посвящённое померанским шпицам. Мы объединяем любовь к породе, внимание к деталям и эстетичный подход к заботе о собаках.',
    aboutButton: 'Узнать о питомнике',

    dogsEyebrow: 'НАША ГОРДОСТЬ',
    dogsTitle: 'Наши собаки',
    dogsText:
      'Познакомьтесь с нашими очаровательными померанскими шпицами.',

    puppiesEyebrow: 'НОВОЕ ПОКОЛЕНИЕ',
    puppiesTitle: 'Доступные щенки',
    puppiesText:
      'Познакомьтесь с малышами, которые ищут свою любящую семью.',
    puppiesButton: 'Узнать о щенках',

    groomingEyebrow: 'КРАСОТА И УХОД',
    groomingTitle: 'Груминг с заботой',
    groomingText:
      'Профессиональный уход за шерстью и внешним видом померанских шпицев с вниманием к индивидуальным особенностям каждой собаки.',
    groomingButton: 'Записаться на груминг',

    contactEyebrow: 'БУДЕМ РАДЫ ЗНАКОМСТВУ',
    contactTitle: 'Свяжитесь с нами',
    contactText:
      'Хотите узнать больше о щенках, наших собаках или услугах груминга? Мы будем рады ответить на ваши вопросы.',
    contactButton: 'Написать в WhatsApp',
  },

  tr: {
    eyebrow: 'POMERANIAN DÜNYASI',
    title: 'Asaletleriyle',
    accent: 'Doğdular',
    description:
      'SULTAN POM dünyasına hoş geldiniz. Güzelliğin, özenin ve asil karakterin buluştuğu özel bir Pomeranian dünyası.',
    primary: 'Yavrularımızı Keşfedin',
    secondary: 'Hakkımızda',

    aboutEyebrow: 'SULTAN POM HAKKINDA',
    aboutTitle: 'Her detayda güzellik',
    aboutText:
      'SULTAN POM, Pomeranian ırkına adanmış özel bir dünyadır. Irkımıza duyduğumuz sevgi, detaylara verdiğimiz önem ve özenli yaklaşımımızla tanışın.',
    aboutButton: 'Bizi Tanıyın',

    dogsEyebrow: 'GURUR KAYNAĞIMIZ',
    dogsTitle: 'Köpeklerimiz',
    dogsText:
      'Sevimli Pomeranian dostlarımızla tanışın.',

    puppiesEyebrow: 'YENİ NESİL',
    puppiesTitle: 'Yavrularımız',
    puppiesText:
      'Sevgi dolu ailelerini bekleyen yavrularımızı keşfedin.',
    puppiesButton: 'Yavrularımız hakkında bilgi alın',

    groomingEyebrow: 'GÜZELLİK VE BAKIM',
    groomingTitle: 'Özenli bakım',
    groomingText:
      'Her köpeğin kendine özgü ihtiyaçlarına uygun, profesyonel Pomeranian bakım ve kuaför hizmeti.',
    groomingButton: 'Randevu alın',

    contactEyebrow: 'TANIŞMAKTAN MUTLULUK DUYARIZ',
    contactTitle: 'Bizimle iletişime geçin',
    contactText:
      'Yavrularımız, köpeklerimiz veya kuaför hizmetlerimiz hakkında bilgi almak ister misiniz? Sorularınızı yanıtlamaktan mutluluk duyarız.',
    contactButton: 'WhatsApp üzerinden yazın',
  },
};

const WHATSAPP_NUMBER = '905XXXXXXXXX';

export const HomePage = () => {
  const { locale } = useOutletContext<LayoutContext>();

  const t = content[locale];

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <div className={styles.home}>
      {/* ==================== HERO ==================== */}

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>{t.eyebrow}</span>

          <h1>
            {t.title}
            <span>{t.accent}</span>
          </h1>

          <p>{t.description}</p>

          <div className={styles.heroButtons}>
            <a href="#puppies" className={styles.primaryButton}>
              {t.primary}
            </a>

            <a href="#about" className={styles.secondaryButton}>
              {t.secondary}
            </a>
          </div>

          <div className={styles.heroSignature}>
            <span />
            <p>SULTAN POM</p>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <img
            src="/images/hero/pomeranian-hero.png"
            alt="Померанский шпиц SULTAN POM"
            fetchPriority="high"
          />

          <div className={styles.imageLabel}>
            <span>SULTAN POM</span>
            <small>Born to Be Royal</small>
          </div>
        </div>
      </section>

      {/* ==================== ABOUT ====================

      <section className={styles.about} id="about">
        <div className={styles.sectionImage}>
          <img
            src="/images/home/about-pomeranian.png"
            alt="Померанский шпиц"
            loading="lazy"
          />
        </div>

        <div className={styles.sectionContent}>
          <span className={styles.eyebrow}>{t.aboutEyebrow}</span>

          <h2>{t.aboutTitle}</h2>

          <p>{t.aboutText}</p>

          <a href="#contact" className={styles.textLink}>
            {t.aboutButton} <span>↗</span>
          </a>
        </div>
      </section>

      ==================== END ABOUT ==================== */}

      {/* ==================== DOGS ====================

      <section className={styles.dogs} id="dogs">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>{t.dogsEyebrow}</span>

          <h2>{t.dogsTitle}</h2>

          <p>{t.dogsText}</p>
        </div>

        <div className={styles.dogsGrid}>
          <div className={styles.dogCard}>
            <img
              src="/images/dogs/dog-1.png"
              alt="Померанский шпиц"
              loading="lazy"
            />
          </div>

          <div className={styles.dogCard}>
            <img
              src="/images/dogs/dog-2.png"
              alt="Померанский шпиц"
              loading="lazy"
            />
          </div>

          <div className={styles.dogCard}>
            <img
              src="/images/dogs/dog-3.png"
              alt="Померанский шпиц"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      ==================== END DOGS ==================== */}

      {/* ==================== PUPPIES ====================

      <section className={styles.puppies} id="puppies">
        <div className={styles.puppiesContent}>
          <span className={styles.eyebrow}>{t.puppiesEyebrow}</span>

          <h2>{t.puppiesTitle}</h2>

          <p>{t.puppiesText}</p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className={styles.primaryButton}
          >
            {t.puppiesButton}
          </a>
        </div>

        <div className={styles.puppiesImage}>
          <img
            src="/images/home/puppies.png"
            alt="Щенки померанского шпица"
            loading="lazy"
          />
        </div>
      </section>

      ==================== END PUPPIES ==================== */}

      {/* ==================== GROOMING ====================

      <section className={styles.grooming} id="grooming">
        <div className={styles.groomingImage}>
          <img
            src="/images/home/grooming.png"
            alt="Уход за померанским шпицем"
            loading="lazy"
          />
        </div>

        <div className={styles.sectionContent}>
          <span className={styles.eyebrow}>{t.groomingEyebrow}</span>

          <h2>{t.groomingTitle}</h2>

          <p>{t.groomingText}</p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className={styles.primaryButton}
          >
            {t.groomingButton}
          </a>
        </div>
      </section>

      ==================== END GROOMING ==================== */}

      {/* ==================== CONTACT ====================

      <section className={styles.contact} id="contact">
        <span className={styles.eyebrow}>{t.contactEyebrow}</span>

        <h2>{t.contactTitle}</h2>

        <p>{t.contactText}</p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className={styles.primaryButton}
        >
          {t.contactButton}
        </a>
      </section>

      ==================== END CONTACT ==================== */}
    </div>
  );
};