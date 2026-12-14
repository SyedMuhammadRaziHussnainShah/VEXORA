/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';
import { normalizeRoute, ROUTE_META, type AppRoute } from './utils/portfolioFilter';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizeRoute(window.location.pathname);
  });

  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [preselectedPackage, setPreselectedPackage] = useState<string | null>(null);
  const [preselectedCountry, setPreselectedCountry] = useState<string | null>(null);
  const [focusServiceId, setFocusServiceId] = useState<string | null>(null);

  const navigate = useCallback(
    (
      route: AppRoute,
      options?: {
        preselectedService?: string;
        preselectedPackage?: string;
        preselectedCountry?: string;
        focusServiceId?: string;
      },
    ) => {
      if (options?.preselectedService) {
        setPreselectedService(options.preselectedService);
      }
      if (options?.preselectedPackage !== undefined) {
        setPreselectedPackage(options.preselectedPackage);
      } else if (route === '/contact' && !options?.preselectedService) {
        setPreselectedPackage(null);
      }
      if (options?.preselectedCountry) {
        setPreselectedCountry(options.preselectedCountry);
      }
      if (options?.focusServiceId) {
        setFocusServiceId(options.focusServiceId);
      } else {
        setFocusServiceId(null);
      }

      if (typeof window !== 'undefined' && window.location.pathname !== route) {
        window.history.pushState({}, '', route);
      }

      setCurrentRoute(route);

      if (typeof window !== 'undefined' && !options?.focusServiceId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [],
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[currentRoute];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', meta.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  return (
    <div className="flex min-h-screen flex-col bg-[#05070D] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#087BFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        <div key={currentRoute} className="vexora-page-enter">
          {currentRoute === '/' && <HomePage onNavigate={navigate} />}
          {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
          {currentRoute === '/services' && (
            <ServicesPage focusServiceId={focusServiceId} onNavigate={navigate} />
          )}
          {currentRoute === '/portfolio' && <PortfolioPage onNavigate={navigate} />}
          {currentRoute === '/contact' && (
            <ContactPage
              preselectedService={preselectedService}
              preselectedPackage={preselectedPackage}
              preselectedCountry={preselectedCountry}
            />
          )}
        </div>
      </main>

      <Footer onNavigate={navigate} />
      <FloatingActions />
    </div>
  );
}
