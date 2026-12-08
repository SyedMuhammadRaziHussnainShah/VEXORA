import React from 'react';
import { Mail, Phone, Globe } from 'lucide-react';
import { AGENCY_INFO, SERVICES_LIST, SOCIAL_LINKS, type ServiceId } from '../config/agencyConfig';
import { SocialIcon, WhatsAppIcon } from './SocialIcons';
import type { AppRoute } from '../utils/portfolioFilter';

interface FooterProps {
  onNavigate: (route: AppRoute, options?: { preselectedService?: string }) => void;
}

const FOOTER_NAV: { route: AppRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/about', label: 'About Us' },
  { route: '/services', label: 'Services' },
  { route: '/portfolio', label: 'Portfolio' },
  { route: '/contact', label: 'Contact Us' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute, serviceTitle?: string) => {
    e.preventDefault();
    onNavigate(route, serviceTitle ? { preselectedService: serviceTitle } : undefined);
  };

  return (
    <footer className="border-t border-white/10 bg-[#05070D] text-[#C8CED8]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF] rounded-md"
            >
              <img
                src={AGENCY_INFO.logoPath}
                alt="VEXORA DIGITAL Official Logo"
                className="h-12 w-12 rounded-md object-contain shrink-0"
              />
              <div>
                <div className="font-display text-lg font-bold tracking-tight text-white">
                  VEXORA <span className="text-[#00C8FF]">DIGITAL</span>
                </div>
                <div className="text-xs tracking-wider text-[#C8CED8]/80">
                  {AGENCY_INFO.tagline}
                </div>
              </div>
            </a>

            <p className="text-sm leading-relaxed text-[#C8CED8]/85 max-w-sm">
              {AGENCY_INFO.description}
            </p>

            <div className="flex items-center gap-2 text-xs text-[#C8CED8]/80">
              <Globe className="h-4 w-4 text-[#00C8FF] shrink-0" aria-hidden="true" />
              <span>{AGENCY_INFO.businessModel} · {AGENCY_INFO.serviceAvailability}</span>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`VEXORA DIGITAL on ${social.label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#071426]/80 text-[#C8CED8] transition-colors duration-150 hover:border-[#087BFF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
                >
                  <SocialIcon id={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleNav(e, item.route)}
                    className="text-[#C8CED8]/85 transition-colors hover:text-[#00C8FF] focus-visible:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_LIST.map((service: { id: ServiceId; title: string }) => (
                <li key={service.id}>
                  <a
                    href="/services"
                    onClick={(e) => handleNav(e, '/services')}
                    className="text-[#C8CED8]/85 transition-colors hover:text-[#00C8FF] focus-visible:outline-none focus-visible:underline"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">Direct Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={AGENCY_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 text-[#C8CED8]/90 transition-colors hover:text-white break-all"
                >
                  <Mail className="h-4 w-4 text-[#087BFF] shrink-0" aria-hidden="true" />
                  <span>{AGENCY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[#C8CED8]/90 transition-colors hover:text-white tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#087BFF] shrink-0" aria-hidden="true" />
                  <span>{AGENCY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#00C8FF] transition-colors hover:text-white tabular-nums"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>WhatsApp Inquiry ({AGENCY_INFO.whatsappDisplay})</span>
                </a>
              </li>
            </ul>
            <p className="text-xs leading-relaxed text-[#C8CED8]/70 pt-1">
              {AGENCY_INFO.workingHours.weekdays}
              <br />
              {AGENCY_INFO.workingHours.sunday} · PKT (UTC+5)
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#C8CED8]/70 sm:flex-row sm:items-center">
          <p>{AGENCY_INFO.copyright}</p>
          <p>{AGENCY_INFO.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
