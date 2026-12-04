import { createBrowserRouter } from 'react-router-dom';

import { HomePage } from '../../pages/home';
import { AboutPage } from '../../pages/about';
import { GroomingPage } from '../../pages/grooming';
import { ContactPage } from '../../pages/contact';

import { AppLayout } from './AppLayout';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/dogs', element: <div>Dogs page — coming soon</div> },
      { path: '/puppies', element: <div>Puppies page — coming soon</div> },
      { path: '/awards', element: <div>Awards page — coming soon</div> },
      { path: '/grooming', element: <GroomingPage /> },
      { path: '/contact', element: <ContactPage /> },
    ],
  },
]);