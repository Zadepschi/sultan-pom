
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { MobileMenu } from './MobileMenu';
import styles from './Header.module.scss';

type Locale = 'tr' | 'ru';

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

const WHATSAPP_NUMBER = '905XXXXXXXXX';

export const Header = ({ locale, onLocaleChange }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}`;

  const closeMenu = () => setMenuOpen(false);

  const changeLocale = (nextLocale: Locale) => {
    void i18n.changeLanguage(nextLocale);
    onLocaleChange(nextLocale);
    closeMenu();
  };

  const navigation = [
    { label: t('header.navigation.about'), href: '/about' },
    { label: t('header.navigation.dogs'), href: '/dogs' },
    { label: t('header.navigation.puppies'), href: '/puppies' },
    { label: t('header.navigation.awards'), href: '/awards' },
    { label: t('header.navigation.grooming'), href: '/grooming' },
    { label: t('header.navigation.contact'), href: '/contact' },
  ];

  return (
    <header className={styles.header}>
      <Link
        to="/"
        className={styles.logo}
        aria-label={t('header.home')}
        onClick={closeMenu}
      >
        <img src="/images/brand/logoSultanpom.png" alt="SULTAN POM" />
      </Link>

     <nav className={styles.navigation}>
  {navigation.map((item) => (
    <NavLink
      to={item.href}
      key={item.href}
      onClick={closeMenu}
      className={({ isActive }) =>
        isActive ? styles.activeLink : ''
      }
    >
      {item.label}
    </NavLink>
  ))}
</nav>

      <div className={styles.actions}>
        <div className={styles.language}>
          <button
            type="button"
            className={locale === 'tr' ? styles.activeLanguage : ''}
            onClick={() => changeLocale('tr')}
          >
            TR
          </button>

          <span>/</span>

          <button
            type="button"
            className={locale === 'ru' ? styles.activeLanguage : ''}
            onClick={() => changeLocale('ru')}
          >
            RU
          </button>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className={styles.contactButton}
        >
          WhatsApp
        </a>

        <button
          type="button"
          className={`${styles.menuToggle} ${
            menuOpen ? styles.menuToggleActive : ''
          }`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={
            menuOpen ? t('header.closeMenu') : t('header.openMenu')
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <MobileMenu
        locale={locale}
        isOpen={menuOpen}
        onClose={closeMenu}
      />
    </header>
  );
};
