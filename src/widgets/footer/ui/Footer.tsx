
import styles from './Footer.module.scss';

type Locale = 'tr' | 'ru';

interface FooterProps {
  locale: Locale;
}

const content = {
  tr: {
    description:
      'SULTAN POM — Pomeranian ırkına adanmış özel bir dünya. Asalet, güzellik ve özen bir arada.',
    navigation: 'KEŞFEDİN',
    contact: 'BİZE ULAŞIN',
    home: 'Ana Sayfa',
    about: 'Hakkımızda',
    dogs: 'Köpeklerimiz',
    puppies: 'Yavrularımız',
    grooming: 'Pet Kuaför',
    awards: 'Ödüller ve Belgeler',
    contacts: 'İletişim',
    rights: 'Tüm hakları saklıdır.',
    privacy: 'Gizlilik Politikası',
    cookies: 'Çerez Politikası',
    kvkk: 'KVKK Aydınlatma Metni',
    terms: 'Kullanım Koşulları',
  },
  ru: {
    description:
      'SULTAN POM — особенный мир, посвящённый померанским шпицам. Благородство, красота и забота.',
    navigation: 'НАВИГАЦИЯ',
    contact: 'КОНТАКТЫ',
    home: 'Главная',
    about: 'О питомнике',
    dogs: 'Наши собаки',
    puppies: 'Доступные щенки',
    grooming: 'Груминг',
    awards: 'Награды и документы',
    contacts: 'Контакты',
    rights: 'Все права защищены.',
    privacy: 'Политика конфиденциальности',
    cookies: 'Политика Cookie',
    kvkk: 'Политика KVKK',
    terms: 'Условия использования',
  },
};


const INSTAGRAM_URL = 'https://www.instagram.com/sultanpom/';
const PHONE_LINK = '905305545116';

export const Footer = ({ locale }: FooterProps) => {
  const t = content[locale];

  const navigation = [
    { label: t.home, href: '/' },
    { label: t.about, href: '/about' },
    { label: t.dogs, href: '/dogs' },
    { label: t.puppies, href: '/puppies' },
    { label: t.awards, href: '/awards' },
    { label: t.grooming, href: '/grooming' },
    { label: t.contacts, href: '/contact' },
  ];

  const legalLinks = [
    { label: t.privacy, href: '/privacy' },
    { label: t.cookies, href: '/cookies' },
    { label: t.kvkk, href: '/kvkk' },
    { label: t.terms, href: '/terms' },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.brand}>
            <a href="/" className={styles.logo}>
              <img
                src="/images/brand/logoSultanpomFooter.png"
                alt="SULTAN POM"
              />
            </a>

            <p className={styles.description}>{t.description}</p>

            <span className={styles.slogan}>Born to Be Royal</span>
          </div>

          <div className={styles.column}>
            <h3>{t.navigation}</h3>

            <nav className={styles.navigation} aria-label={t.navigation}>
              {navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className={styles.column}>
            <h3>{t.contact}</h3>

            <div className={styles.contactLinks}>
  <a
    href={`https://wa.me/${PHONE_LINK}`}
    target="_blank"
    rel="noopener noreferrer"
  >
    WhatsApp
  </a>

  <a
    href={INSTAGRAM_URL}
    target="_blank"
    rel="noopener noreferrer"
  >
    Instagram
  </a>
</div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {new Date().getFullYear()} SULTAN POM. {t.rights}
          </span>

          <div className={styles.legal}>
            {legalLinks.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
