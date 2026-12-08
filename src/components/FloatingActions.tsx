import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AGENCY_INFO } from '../config/agencyConfig';
import { WhatsAppIcon } from './SocialIcons';

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#071426]/95 text-[#C8CED8] shadow-lg backdrop-blur-md transition-all duration-150 hover:border-[#00C8FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <a
        href={AGENCY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with VEXORA DIGITAL"
        className="inline-flex h-12 items-center gap-2 rounded-full border border-[#00C8FF]/40 bg-[#087BFF] px-4 text-sm font-semibold text-white shadow-lg shadow-[#087BFF]/25 transition-all duration-150 hover:bg-[#00C8FF] hover:text-[#05070D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
}
