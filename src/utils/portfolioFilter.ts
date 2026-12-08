import type { PortfolioCategory, PortfolioProject } from '../config/agencyConfig';

export type AppRoute = '/' | '/about' | '/services' | '/portfolio' | '/contact';

export interface RouteMeta {
  route: AppRoute;
  label: string;
  title: string;
  description: string;
}

export const ROUTE_META: Record<AppRoute, RouteMeta> = {
  '/': {
    route: '/',
    label: 'Home',
    title: 'VEXORA DIGITAL | Professional Digital Solutions Agency',
    description:
      'VEXORA DIGITAL provides professional website design and development, branding, graphic design, digital marketing, SEO, e-commerce, and custom digital solutions.',
  },
  '/about': {
    route: '/about',
    label: 'About Us',
    title: 'About Us | VEXORA DIGITAL',
    description:
      'Learn about VEXORA DIGITAL, our mission, vision, core values, and the dedicated three-member team delivering remote digital solutions.',
  },
  '/services': {
    route: '/services',
    label: 'Services',
    title: 'Our Services | VEXORA DIGITAL',
    description:
      'Explore VEXORA DIGITAL services including website design and development, branding, digital marketing, SEO, domain and hosting setup, e-commerce, and custom digital solutions.',
  },
  '/portfolio': {
    route: '/portfolio',
    label: 'Portfolio',
    title: 'Portfolio | VEXORA DIGITAL',
    description:
      'Explore selected projects and concept demonstrations showcasing VEXORA DIGITAL design and technical capabilities.',
  },
  '/contact': {
    route: '/contact',
    label: 'Contact Us',
    title: 'Contact Us | VEXORA DIGITAL',
    description:
      'Get in touch with VEXORA DIGITAL via WhatsApp, direct phone, email, or our project inquiry form.',
  },
};

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase();
  if (cleaned === '' || cleaned === '/index.html') return '/';
  if (cleaned === '/about' || cleaned === '/about.html') return '/about';
  if (cleaned === '/services' || cleaned === '/services.html') return '/services';
  if (cleaned === '/portfolio' || cleaned === '/portfolio.html') return '/portfolio';
  if (cleaned === '/contact' || cleaned === '/contact.html') return '/contact';
  return '/';
}

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  category: PortfolioCategory,
): PortfolioProject[] {
  if (category === 'All Projects') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}
