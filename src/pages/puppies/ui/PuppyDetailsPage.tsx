
import { useState } from 'react';
import { useOutletContext, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Heart,
  PawPrint,
  ShieldCheck,
  Weight,
  Venus,
  Mars,
  MessageCircle,
} from 'lucide-react';

import type { LayoutContext } from '../../../app/router/AppLayout';
import styles from './PuppyDetailsPage.module.scss';

// Временные данные. Позже вынесем их в data/puppies.ts.
const puppies = [
  {
    id: '1',
    name: 'Мальчик №1',
    nameTr: 'Erkek Yavru №1',
    age: '2 месяца',
    ageTr: '2 aylık',
    gender: 'male',
    color: 'Оранжевый',
    colorTr: 'Turuncu',
    weight: '850 г',
    birthday: '14.10.2026',
    description:
      'Очаровательный малыш с прекрасным характером. Любознательный, ласковый и очень общительный. Растёт в домашней атмосфере, окружённый заботой и вниманием.',
    descriptionTr:
      'Harika karakterli, sevimli bir yavru. Meraklı, sevecen ve oldukça sosyal. Ev ortamında, sevgi ve özenle büyüyor.',
    images: [
      '/images/puppy/puppy1.jpeg',
      '/images/puppy/puppy2.jpeg',
      '/images/puppy/puppy3.jpeg',
    ],
  },
  {
    id: '2',
    name: 'Девочка №2',
    nameTr: 'Dişi Yavru №2',
    age: '2,5 месяца',
    ageTr: '2,5 aylık',
    gender: 'female',
    color: 'Кремовый',
    colorTr: 'Krem',
    weight: '900 г',
    birthday: '01.10.2026',
    description:
      'Нежная и ласковая девочка с выразительной мордочкой. Любит внимание и с удовольствием играет.',
    descriptionTr:
      'Sevimli ve nazik bir kız yavru. İlgi görmeyi seviyor ve keyifle oyun oynuyor.',
    images: [
      '/images/puppy/puppy2.jpeg',
      '/images/puppy/puppy1.jpeg',
    ],
  },
  {
    id: '3',
    name: 'Мальчик №3',
    nameTr: 'Erkek Yavru №3',
    age: '3 месяца',
    ageTr: '3 aylık',
    gender: 'male',
    color: 'Оранжевый соболь',
    colorTr: 'Turuncu sable',
    weight: '1,1 кг',
    birthday: '14.09.2026',
    description:
      'Активный и дружелюбный малыш. Обладает яркой внешностью и любознательным характером.',
    descriptionTr:
      'Enerjik ve arkadaş canlısı bir yavru. Dikkat çekici görünümü ve meraklı karakteriyle öne çıkıyor.',
    images: [
      '/images/puppy/puppy3.jpeg',
      '/images/puppy/puppy1.jpeg',
    ],
  },
  {
    id: '4',
    name: 'Девочка №4',
    nameTr: 'Dişi Yavru №4',
    age: '2 месяца',
    ageTr: '2 aylık',
    gender: 'female',
    color: 'Кремовый',
    colorTr: 'Krem',
    weight: '800 г',
    birthday: '14.10.2026',
    description:
      'Маленькая красавица с мягким характером. Растёт в любви, заботе и спокойной домашней обстановке.',
    descriptionTr:
      'Yumuşak huylu, minik bir güzellik. Sevgi ve özen dolu bir ev ortamında büyüyor.',
    images: [
      '/images/puppy/puppy1.jpeg',
      '/images/puppy/puppy2.jpeg',
    ],
  },
];

export const PuppyDetailsPage = () => {
  const { locale } = useOutletContext<LayoutContext>();
  const { id } = useParams();

  const puppy = puppies.find((item) => item.id === id);

  const [activeImage, setActiveImage] = useState(0);

  const isRu = locale === 'ru';

  if (!puppy) {
    return (
      <section className={styles.notFound}>
        <PawPrint size={48} />
        <h1>{isRu ? 'Щенок не найден' : 'Yavru bulunamadı'}</h1>
        <Link to="/puppies">
          {isRu ? 'Все щенки' : 'Tüm yavrular'}
        </Link>
      </section>
    );
  }

  const whatsappMessage = encodeURIComponent(
    isRu
      ? `Здравствуйте! Меня интересует ${puppy.name}. Хотелось бы узнать подробнее.`
      : `Merhaba! ${puppy.nameTr} hakkında bilgi almak istiyorum.`
  );

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link to="/puppies" className={styles.backLink}>
          <ArrowLeft size={18} />
          {isRu ? 'Все щенки' : 'Tüm yavrular'}
        </Link>

        <div className={styles.details}>
          <div className={styles.gallery}>
            <div className={styles.mainImage}>
              <img
                src={puppy.images[activeImage]}
                alt={isRu ? puppy.name : puppy.nameTr}
              />

              <span className={styles.imageLabel}>
                <Heart size={15} />
                SULTAN POM
              </span>
            </div>

            <div className={styles.thumbnails}>
              {puppy.images.map((image, index) => (
                <button
                  key={image + index}
                  type="button"
                  className={`${styles.thumbnail} ${
                    activeImage === index ? styles.activeThumbnail : ''
                  }`}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Photo ${index + 1}`}
                  aria-pressed={activeImage === index}
                >
                  <img src={image} alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className={styles.info}>
            <span className={styles.eyebrow}>
              <span />
              {isRu ? 'НАШИ МАЛЫШИ' : 'YAVRULARIMIZ'}
            </span>

            <h1>{isRu ? puppy.name : puppy.nameTr}</h1>

            <p className={styles.subtitle}>
              {isRu
                ? 'Померанский шпиц'
                : 'Pomeranian'}
            </p>

            <p className={styles.description}>
              {isRu ? puppy.description : puppy.descriptionTr}
            </p>

            <div className={styles.specifications}>
              <div className={styles.specification}>
                {puppy.gender === 'male' ? (
                  <Mars size={21} />
                ) : (
                  <Venus size={21} />
                )}
                <div>
                  <span>{isRu ? 'Пол' : 'Cinsiyet'}</span>
                  <strong>
                    {puppy.gender === 'male'
                      ? isRu ? 'Мальчик' : 'Erkek'
                      : isRu ? 'Девочка' : 'Dişi'}
                  </strong>
                </div>
              </div>

              <div className={styles.specification}>
                <CalendarDays size={21} />
                <div>
                  <span>{isRu ? 'Возраст' : 'Yaş'}</span>
                  <strong>{isRu ? puppy.age : puppy.ageTr}</strong>
                </div>
              </div>

              <div className={styles.specification}>
                <PawPrint size={21} />
                <div>
                  <span>{isRu ? 'Окрас' : 'Renk'}</span>
                  <strong>{isRu ? puppy.color : puppy.colorTr}</strong>
                </div>
              </div>

              <div className={styles.specification}>
                <Weight size={21} />
                <div>
                  <span>{isRu ? 'Вес' : 'Ağırlık'}</span>
                  <strong>{puppy.weight}</strong>
                </div>
              </div>

              <div className={styles.specification}>
                <ShieldCheck size={21} />
                <div>
                  <span>{isRu ? 'Дата рождения' : 'Doğum tarihi'}</span>
                  <strong>{puppy.birthday}</strong>
                </div>
              </div>
            </div>

            <div className={styles.note}>
              <ShieldCheck size={22} />
              <p>
                {isRu
                  ? 'Подробную информацию о здоровье, документах и родителях щенка вы можете получить у нас.'
                  : 'Yavrunun sağlığı, belgeleri ve ebeveynleri hakkında detaylı bilgiyi bizden alabilirsiniz.'}
              </p>
            </div>

            <a
              href={`https://wa.me/905XXXXXXXXX?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactButton}
            >
              <MessageCircle size={20} />
              {isRu ? 'Узнать о щенке' : 'Yavru hakkında bilgi alın'}
              <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
};
