import LandingPage from './pages/LandingPage';
import VehiclesPage from './pages/VehiclesPage';
import ComponentsPage from './pages/ComponentsPage';
import SystemComponentsPage from './pages/SystemComponentsPage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';
import MorePage from './pages/MorePage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
}

const routes: RouteConfig[] = [
  { name: 'Home',             path: '/',               element: <LandingPage /> },
  { name: 'Vehicles',         path: '/vehicles',       element: <VehiclesPage /> },
  { name: 'Components',       path: '/components',     element: <ComponentsPage /> },
  { name: 'System Components',path: '/system-components', element: <SystemComponentsPage /> },
  { name: 'Products',         path: '/products',       element: <ProductsPage /> },
  { name: 'Services',         path: '/services',       element: <ServicesPage /> },
  { name: 'More',             path: '/more',           element: <MorePage /> },
  { name: 'About',            path: '/about',          element: <AboutPage /> },
];

export default routes;
