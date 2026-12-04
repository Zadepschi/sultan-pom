
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationTR from './locales/translation.tr.json';
import translationRU from './locales/translation.ru.json';

i18n.use(initReactI18next).init({
  resources: {
    tr: {
      translation: translationTR,
    },
    ru: {
      translation: translationRU,
    },
  },

  lng: 'tr',
  fallbackLng: 'tr',

  interpolation: {
    escapeValue: false,
  },

  react: {
    useSuspense: false,
  },
});

export default i18n;
