
import { useOutletContext } from 'react-router-dom';
import type { LayoutContext } from '../../../app/router/AppLayout';

import styles from './AboutPage.module.scss';

// ========================================
// COMING SOON PAGE
// ========================================

export const AboutPage = () => {
  const { locale } = useOutletContext<LayoutContext>();

  const translations = {
    tr: {
      eyebrow: 'ANTALYA · SULTAN POM DÜNYASI',
      title: 'Çok Yakında',
      description: 'Yeni sayfamız üzerinde çalışıyoruz. Çok yakında sizlerle olacağız.',
      signature: 'Born to Be Royal',
    },
    ru: {
      eyebrow: 'АНТАЛИЯ · МИР SULTAN POM',
      title: 'Скоро открытие',
      description: 'Мы работаем над обновлением этой страницы. Совсем скоро она будет готова.',
      signature: 'Born to Be Royal',
    },
  };

  const t = translations[locale];

  return (
    <main className={styles.comingSoon}>
      <div className={styles.comingSoonContent}>
        <span className={styles.eyebrow}>
          {t.eyebrow}
        </span>

        <span className={styles.brand}>
          SULTAN POM
        </span>

        <span className={styles.decorativeLine} />

        <h1>{t.title}</h1>

        <p>{t.description}</p>

        <span className={styles.signature}>
          {t.signature}
        </span>
      </div>
    </main>
  );
};

/*
==================================================
СТАРАЯ ВЕРСИЯ ABOUT PAGE — СОХРАНЕНА
==================================================

import { Link, useOutletContext } from 'react-router-dom';

import type { LayoutContext } from '../../../app/router/AppLayout';

import styles from './AboutPage.module.scss';

const content = {
  tr: {
    heroEyebrow: 'ANTALYA · SULTAN POM DÜNYASI',
    heroTitle: 'Profesyonel deneyim, özel bir sevgi.',
    heroIntro:
      '20 yıllık köpeklerle çalışma deneyimimizi, 15 yıldır Pomeranian ırkına duyduğumuz özel ilgiyle birleştiriyoruz.',
    signature: 'Born to Be Royal',

    storyLabel: 'HİKÂYEMİZ',
    storyTitle: 'Hayvan sevgisiyle başlayan bir yolculuk.',
    storyText:
      'Köpekler ve kediler her zaman hayatımızın bir parçası oldu. Köpeklerle profesyonel olarak çalıştığımız 20 yıllık deneyimimiz, zaman içinde Pomeranian ırkına duyduğumuz özel ilgiyle birleşti. Son 15 yıldır çalışmalarımızı Pomeranian ırkına odaklayarak sürdürüyoruz. Bugün Antalya’da SULTAN POM çatısı altında deneyimimizi, sevgimizi ve bu özel ırka duyduğumuz tutkuyu bir araya getiriyoruz.',

    philosophyLabel: 'FELSEFEMİZ',
    philosophyTitle: 'Her köpek özeldir.',
    philosophyText:
      'Yaklaşımımızın merkezinde sevgi, sorumluluk ve profesyonel bakım yer alır. Köpeklerimizin sağlığına, beslenmesine, günlük aktivitelerine, sosyalleşmesine ve genel refahına özen gösteriyoruz. Amacımız yalnızca güzel görünen Pomeranianlar değil; mutlu, bakımlı ve sevgi dolu bir ortamda büyüyen köpekler yetiştirmektir.',

    facilitiesLabel: 'YAŞAM ALANLARIMIZ',
    facilitiesTitle: 'Bir evin sıcaklığı, bir bahçenin özgürlüğü.',
    facilitiesText:
      'Köpeklerimiz bizimle birlikte ev ortamında yaşar. Evimizin bahçesi, onların oyun oynaması, hareket etmesi ve açık havada vakit geçirmesi için alan sunar. Günlük yaşamlarında aktivite, dinlenme ve insanlarla iletişim önemli bir yer tutar. Temiz, güvenli ve sevgi dolu bir ortamda yaşamaları bizim için önceliklidir.',

    puppiesLabel: 'YAVRULARIMIZA ÖZEN',
    puppiesTitle: 'Yeni hayatlarına sevgiyle hazırlanırlar.',
    puppiesText:
      'Yavrularımızın gelişimini yakından takip ediyor; veteriner kontrolüne, yaşlarına uygun beslenmeye, günlük bakıma ve sosyalleşmeye önem veriyoruz. Yeni aileleriyle buluşmadan önce ihtiyaçlarına uygun hazırlık sürecinden geçmelerine özen gösteriyoruz. Gelecekteki sahiplerine bakım, beslenme ve alışma süreci hakkında bilgi veriyor, yavrularımız yeni yuvalarına gittikten sonra da onlarla iletişimimizi sürdürüyoruz.',
    puppiesNote:
      'SULTAN POM için sorumluluk, yavrunun yeni ailesine kavuşmasıyla sona ermez.',

    groomingLabel: 'PROFESYONEL GROOMING',
    groomingTitle: 'Pomeranian ırkına özel bakım.',
    groomingText:
      'Pomeranianların kendine özgü tüy yapısı, bilinçli ve düzenli bakım gerektirir. SULTAN POM’da yalnızca Pomeranian ırkına yönelik profesyonel grooming hizmeti sunuyoruz. Her köpeğin tüy yapısını, görünümünü ve bireysel ihtiyaçlarını dikkate alarak özenli bir bakım yaklaşımı benimsiyoruz.',
    groomingButton: 'GROOMING HİZMETLERİMİZ',

    dogsLabel: 'KÖPEKLERİMİZ',
    dogsTitle: 'SULTAN POM ailesiyle tanışın.',
    dogsText:
      'Her köpeğin kendine özgü karakteri, güzelliği ve hikâyesi var. Köpeklerimizi daha yakından tanıyın ve bireysel profillerini keşfedin.',
    dogsButton: 'KÖPEKLERİMİZİ KEŞFEDİN',

    awardsLabel: 'ÖDÜLLER VE SERTİFİKALAR',
    awardsTitle: 'Deneyimimizin ve başarılarımızın izleri.',
    awardsText:
      'Profesyonel çalışma hayatımız boyunca katıldığımız yarışmalarda elde ettiğimiz başarıları, profesyonel sertifikalarımızı ve sergi unvanlarımızı keşfedin.',
    awardsButton: 'ÖDÜLLERİ GÖRÜNTÜLEYİN',

    closingText: 'Sevgiyle büyür, özenle parlar.',
  },

  ru: {
    heroEyebrow: 'АНТАЛИЯ · МИР SULTAN POM',
    heroTitle: 'Профессиональный опыт, особая любовь.',
    heroIntro:
      'Мы объединяем 20 лет профессиональной работы с собаками и 15 лет особого внимания к породе померанский шпиц.',
    signature: 'Born to Be Royal',

    storyLabel: 'НАША ИСТОРИЯ',
    storyTitle: 'Путь, начавшийся с любви к животным.',
    storyText:
      'Собаки и кошки всегда были частью нашей жизни. Двадцать лет профессиональной работы с собаками стали основой опыта, который со временем соединился с особым интересом к породе померанский шпиц. Последние 15 лет наша деятельность сосредоточена именно на померанцах. Сегодня в Анталии, под именем SULTAN POM, мы объединяем профессиональный опыт, любовь и увлечённость этой особенной породой.',

    philosophyLabel: 'НАША ФИЛОСОФИЯ',
    philosophyTitle: 'Каждая собака особенна.',
    philosophyText:
      'В основе нашего подхода — любовь, ответственность и профессиональный уход. Мы уделяем внимание здоровью собак, их питанию, ежедневной активности, социализации и общему благополучию. Наша цель — не просто красивые померанские шпицы, а счастливые, ухоженные собаки, которые растут в атмосфере заботы и любви.',

    facilitiesLabel: 'НАШ ДОМ И САД',
    facilitiesTitle: 'Уют домашней атмосферы и простор сада.',
    facilitiesText:
      'Наши собаки живут вместе с нами в доме. Сад предоставляет им пространство для игр, движения и прогулок на свежем воздухе. В повседневной жизни важное место занимают активность, отдых и общение с человеком. Для нас принципиально, чтобы собаки жили в чистой, безопасной и доброжелательной обстановке.',

    puppiesLabel: 'ЗАБОТА О ЩЕНКАХ',
    puppiesTitle: 'С любовью готовим к новой жизни.',
    puppiesText:
      'Мы внимательно следим за развитием щенков, уделяем внимание ветеринарному наблюдению, соответствующему возрасту питанию, ежедневному уходу и социализации. Перед встречей с новой семьёй щенки проходят необходимую подготовку с учётом их возраста и потребностей. Будущие владельцы получают рекомендации по уходу, питанию и адаптации. Мы поддерживаем связь и после переезда щенка в новый дом.',
    puppiesNote:
      'Для SULTAN POM ответственность не заканчивается в день переезда щенка.',

    groomingLabel: 'ПРОФЕССИОНАЛЬНЫЙ ГРУМИНГ',
    groomingTitle: 'Специализированный уход за померанцами.',
    groomingText:
      'Особенная структура шерсти померанского шпица требует грамотного и регулярного ухода. В SULTAN POM мы предлагаем профессиональный груминг исключительно для померанских шпицев. При уходе учитываем структуру шерсти, внешний вид и индивидуальные особенности каждой собаки.',
    groomingButton: 'УСЛУГИ ГРУМИНГА',

    dogsLabel: 'НАШИ СОБАКИ',
    dogsTitle: 'Познакомьтесь с семьёй SULTAN POM.',
    dogsText:
      'У каждой собаки свой характер, своя красота и своя история. Познакомьтесь с нашими питомцами поближе и посмотрите их индивидуальные профили.',
    dogsButton: 'ПОЗНАКОМИТЬСЯ С СОБАКАМИ',

    awardsLabel: 'НАГРАДЫ И СЕРТИФИКАТЫ',
    awardsTitle: 'История опыта и достижений.',
    awardsText:
      'Познакомьтесь с результатами участия в соревнованиях, профессиональными сертификатами и выставочными титулами.',
    awardsButton: 'ПОСМОТРЕТЬ НАГРАДЫ',

    closingText: 'Растут в любви, сияют благодаря заботе.',
  },
};

export const AboutPage = () => {
  const { locale } = useOutletContext<LayoutContext>();
  const t = content[locale];

  return (
    <div className={styles.about}>
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <img src="/images/hero/pomeranian-hero.png" alt="Pomeranian — SULTAN POM" />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>{t.heroEyebrow}</span>
          <span className={styles.heroAccent}>SULTAN POM</span>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroIntro}</p>
          <span className={styles.heroSignature}>{t.signature}</span>
        </div>
      </section>

      <section className={styles.story} id="story">
        <div className={styles.storyImage}>
          <img src="/images/home/about-pomeranian.png" alt="Pomeranian — SULTAN POM hikâyesi" loading="lazy" />
        </div>
        <div className={styles.storyContent}>
          <span className={styles.eyebrow}>{t.storyLabel}</span>
          <h2>{t.storyTitle}</h2>
          <span className={styles.divider} />
          <p>{t.storyText}</p>
        </div>
      </section>

      <section className={styles.philosophy} id="philosophy">
        <div className={styles.philosophyImage}>
          <img src="/images/dogs/dog-2.png" alt="SULTAN POM — bakım ve sevgi" loading="lazy" />
        </div>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>{t.philosophyLabel}</span>
          <h2>{t.philosophyTitle}</h2>
          <span className={styles.divider} />
          <p>{t.philosophyText}</p>
        </div>
      </section>

      <section className={styles.facilities} id="facilities">
        <div className={styles.facilitiesContent}>
          <span className={styles.eyebrow}>{t.facilitiesLabel}</span>
          <h2>{t.facilitiesTitle}</h2>
          <p>{t.facilitiesText}</p>
        </div>
        <div className={styles.facilitiesImage}>
          <img src="/images/dogs/dog-3.png" alt="SULTAN POM köpekleri" loading="lazy" />
        </div>
      </section>

      <section className={styles.puppies} id="puppies">
        <div className={styles.puppiesImage}>
          <img src="/images/home/puppies.png" alt="SULTAN POM yavruları" loading="lazy" />
        </div>
        <div className={styles.puppiesContent}>
          <span className={styles.eyebrow}>{t.puppiesLabel}</span>
          <h2>{t.puppiesTitle}</h2>
          <span className={styles.divider} />
          <p>{t.puppiesText}</p>
          <p className={styles.puppiesNote}>{t.puppiesNote}</p>
        </div>
      </section>

      <section className={styles.grooming} id="grooming">
        <div className={styles.groomingContent}>
          <span className={styles.eyebrow}>{t.groomingLabel}</span>
          <h2>{t.groomingTitle}</h2>
          <p>{t.groomingText}</p>
          <Link to="/grooming" className={styles.button}>{t.groomingButton}</Link>
        </div>
        <div className={styles.groomingImage}>
          <img src="/images/home/grooming.png" alt="Pomeranian profesyonel grooming" loading="lazy" />
        </div>
      </section>

      <section className={styles.dogs} id="dogs">
        <div className={styles.dogsImage}>
          <img src="/images/dogs/dog-1.png" alt="SULTAN POM köpekleri" loading="lazy" />
        </div>
        <div className={styles.dogsContent}>
          <span className={styles.eyebrow}>{t.dogsLabel}</span>
          <h2>{t.dogsTitle}</h2>
          <p>{t.dogsText}</p>
          <Link to="/dogs" className={styles.button}>{t.dogsButton}</Link>
        </div>
      </section>

      <section className={styles.awards} id="awards">
        <div className={styles.awardsContent}>
          <span className={styles.eyebrow}>{t.awardsLabel}</span>
          <h2>{t.awardsTitle}</h2>
          <p>{t.awardsText}</p>
          <Link to="/awards" className={styles.button}>{t.awardsButton}</Link>
        </div>
        <div className={styles.awardsImage}>
          <img src="/images/dogs/dog-3.png" alt="SULTAN POM" loading="lazy" />
        </div>
      </section>

      <section className={styles.closing}>
        <span>{t.signature}</span>
        <div className={styles.divider} />
        <p>{t.closingText}</p>
        <strong>SULTAN POM</strong>
      </section>
    </div>
  );
};

*/
