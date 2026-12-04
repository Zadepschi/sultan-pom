import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import { Header } from '../../widgets/header';
import { Footer } from '../../widgets/footer';

export type Locale = 'tr' | 'ru';

export interface LayoutContext {
  locale: Locale;
}

export const AppLayout = () => {
  const [locale, setLocale] = useState<Locale>('tr');

  return (
    <>
      <Header
        locale={locale}
        onLocaleChange={setLocale}
      />

      <main>
        <Outlet context={{ locale }} />
      </main>

      <Footer locale={locale} />
    </>
  );
};