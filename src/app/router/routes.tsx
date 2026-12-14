import { createBrowserRouter } from 'react-router-dom';

import { HomePage } from '../../pages/home';
import { AboutPage } from '../../pages/about';
import { GroomingPage } from '../../pages/grooming';
import { ContactPage } from '../../pages/contact';
import { PuppiesPage,PuppyDetailsPage } from '../../pages/puppies';
import { AwardsPage } from '../../pages/awards';


import { AppLayout } from './AppLayout';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/puppies', element: <PuppiesPage /> },
      { path: '/puppies/:id', element: <PuppyDetailsPage /> },
      { path: '/awards', element: <AwardsPage /> },
      { path: '/grooming', element: <GroomingPage /> },
      { path: '/contact', element: <ContactPage /> },
    ],
  },
]);