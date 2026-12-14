
import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import { Header } from '../../widgets/header';
import { Footer } from '../../widgets/footer';
import { ScrollToTop } from '../../shared/ui/ScrollToTop/ScrollToTop';

export type Locale = 'tr' | 'ru';

export interface LayoutContext {
  locale: Locale;
}

export const AppLayout = () => {
  const [locale, setLocale] = useState<Locale>('tr');

  return (
    <>
      <ScrollToTop />

      <Header
        locale={locale}
        onLocaleChange={setLocale}
      />

      <Outlet context={{ locale }} />

      <Footer locale={locale} />
    </>
  );
};
