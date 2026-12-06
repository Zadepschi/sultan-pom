
import { Link, useOutletContext } from 'react-router-dom';
import type { LayoutContext } from '../../../app/router/AppLayout';

import styles from './AboutPage.module.scss';

const content = {
  tr: {
    heroEyebrow: 'ANTALYA · SULTAN POM DÜNYASI',
    ownerName: 'Olga Sultan',
    ownerRole: 'SULTAN POM KURUCUSU',
    heroTitle: 'Profesyonel deneyim, özel bir sevgi.',
    heroIntro:
      'Ben Olga Sultan. Hayvanlara duyduğum sevgi ve yıllara dayanan deneyimimle Antalya’da SULTAN POM’u kurdum. Hayatımı Pomeranian ırkına, onların bakımına ve sağlıklı gelişimine adadım.',
    experience:
      '20 yıllık köpeklerle çalışma deneyimi ve Pomeranian ırkına odaklanan 15 yıl.',
    signature: 'Born to Be Royal',

    storyLabel: 'HİKÂYEMİZ',
    storyTitle: 'Hayvan sevgisiyle başlayan bir yolculuk.',
    storyText:
      'Köpekler ve kediler her zaman hayatımın bir parçası oldu. Köpeklerle profesyonel olarak çalıştığım 20 yıllık deneyimim, zaman içinde Pomeranian ırkına duyduğum özel ilgiyle birleşti. Son 15 yıldır çalışmalarımı özellikle Pomeranian ırkına odaklayarak sürdürüyorum. Bugün Antalya’da SULTAN POM çatısı altında deneyimimi, sevgimi ve bu özel ırka duyduğum tutkuyu bir araya getiriyorum.',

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
    ownerName: 'Ольга Султан',
    ownerRole: 'ОСНОВАТЕЛЬ SULTAN POM',
    heroTitle: 'Профессиональный опыт, особая любовь.',
    heroIntro:
      'Меня зовут Ольга Султан. Любовь к животным и многолетний профессиональный опыт стали основой создания питомника SULTAN POM в Анталии. Особое место в моей жизни занимает порода померанский шпиц, её уход и развитие.',
    experience:
      '20 лет профессиональной работы с собаками и 15 лет особого внимания к породе померанский шпиц.',
    signature: 'Born to Be Royal',

    storyLabel: 'НАША ИСТОРИЯ',
    storyTitle: 'Путь, начавшийся с любви к животным.',
    storyText:
      'Собаки и кошки всегда были частью моей жизни. Двадцать лет профессиональной работы с собаками стали основой опыта, который со временем соединился с особым интересом к породе померанский шпиц. Последние 15 лет моя деятельность сосредоточена именно на померанцах. Сегодня в Анталии, под именем SULTAN POM, я объединяю профессиональный опыт, любовь и увлечённость этой особенной породой.',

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
    <main className={styles.about}>
      {/* HERO — OWNER AND INTRODUCTION */}
     <section className={styles.hero}>
  <div className={styles.heroImage}>
    <img
      src="/images/about/about.png"
      alt={
        locale === 'tr'
          ? 'SULTAN POM kurucusu Olga Sultan, Pomeranian köpeğiyle'
          : 'Ольга Султан, основатель SULTAN POM, с померанским шпицем'
      }
    />

    <div className={styles.imageLabel}>
      <span>SULTAN POM</span>
      <small>Born to Be Royal</small>
    </div>
  </div>

  <div className={styles.heroContent}>
    <span className={styles.eyebrow}>
      {t.heroEyebrow}
    </span>

    <span className={styles.heroAccent}>
      SULTAN POM
    </span>

    <span className={styles.ownerRole}>
      {t.ownerRole}
    </span>

    <h1>{t.ownerName}</h1>

    <h2>{t.heroTitle}</h2>

    <p>{t.heroIntro}</p>

    <p className={styles.experienceText}>
      {t.experience}
    </p>

    <span className={styles.heroSignature}>
      {t.signature}
    </span>
  </div>
</section>

      {/* OUR STORY */}
      <section className={styles.story} id="story">
        <div className={styles.storyImage}>
          <img
            src="/images/about/puppies.png"
            alt="SULTAN POM"
            loading="lazy"
          />
        </div>

        <div className={styles.storyContent}>
          <span className={styles.eyebrow}>
            {t.storyLabel}
          </span>

          <h2>{t.storyTitle}</h2>

          <span className={styles.divider} />

          <p>{t.storyText}</p>
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className={styles.philosophy} id="philosophy">
        <div className={styles.philosophyImage}>
          <img
            src="/images/dogs/dog-2.png"
            alt="SULTAN POM"
            loading="lazy"
          />
        </div>

        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            {t.philosophyLabel}
          </span>

          <h2>{t.philosophyTitle}</h2>

          <span className={styles.divider} />

          <p>{t.philosophyText}</p>
        </div>
      </section>

      {/* HOME AND GARDEN */}
      <section className={styles.facilities} id="facilities">
        <div className={styles.facilitiesContent}>
          <span className={styles.eyebrow}>
            {t.facilitiesLabel}
          </span>

          <h2>{t.facilitiesTitle}</h2>

          <p>{t.facilitiesText}</p>
        </div>

        <div className={styles.facilitiesImage}>
          <img
            src="/images/about/garden.jpeg"
            alt="SULTAN POM köpekleri"
            loading="lazy"
          />
        </div>
      </section>

      {/* PUPPIES */}
      <section className={styles.puppies} id="puppies">
        <div className={styles.puppiesImage}>
          <img
            src="/images/about/puppies-2.png"
            alt="SULTAN POM yavruları"
            loading="lazy"
          />
        </div>

        <div className={styles.puppiesContent}>
          <span className={styles.eyebrow}>
            {t.puppiesLabel}
          </span>

          <h2>{t.puppiesTitle}</h2>

          <span className={styles.divider} />

          <p>{t.puppiesText}</p>

          <p className={styles.puppiesNote}>
            {t.puppiesNote}
          </p>
        </div>
      </section>


      {/* CLOSING */}
      <section className={styles.closing}>
        <span>{t.signature}</span>

        <div className={styles.divider} />

        <p>{t.closingText}</p>

        <strong>SULTAN POM</strong>
      </section>
    </main>
  );
};
