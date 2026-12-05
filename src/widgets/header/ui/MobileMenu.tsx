
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import styles from './MobileMenu.module.scss';

interface MobileMenuProps {
  locale: 'tr' | 'ru';
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu = ({
  isOpen,
  onClose,
}: MobileMenuProps) => {
  const { t } = useTranslation();

  const navigation = [
    { label: t('header.navigation.about'), href: '/about' },
    { label: t('header.navigation.dogs'), href: '/dogs' },
    { label: t('header.navigation.puppies'), href: '/puppies' },
    { label: t('header.navigation.awards'), href: '/awards' },
    { label: t('header.navigation.grooming'), href: '/grooming' },
    { label: t('header.navigation.contact'), href: '/contact' },
  ];

  return (
    <nav
      id="mobile-navigation"
      className={`${styles.menu} ${isOpen ? styles.menuOpen : ''}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        className={styles.closeButton}
        onClick={onClose}
        aria-label={t('header.closeMenu')}
        tabIndex={isOpen ? 0 : -1}
      >
        <span />
        <span />
      </button>

      <img
        src="/images/menu/pomeranian-mascot.png"
        alt=""
        className={styles.mascot}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <div className={styles.links}>
          {navigation.map((item, index) => (
            <Link
              to={item.href}
              key={item.href}
              className={styles.link}
              onClick={onClose}
              tabIndex={isOpen ? 0 : -1}
              style={{
                transitionDelay: isOpen
                  ? `${index * 70}ms`
                  : '0ms',
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className={styles.signature}>
          <span>SULTAN POM</span>
          <small>Born to Be Royal</small>
        </div>
      </div>
    </nav>
  );
};
