import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SERVICES_LIST } from '../config/agencyConfig';
import { ArchitecturalPreview, ServiceIcon } from '../components/ServiceVisual';
import { PricingSection } from '../components/PricingSection';
import type { AppRoute } from '../utils/portfolioFilter';

interface ServicesPageProps {
  focusServiceId?: string | null;
  onNavigate: (
    route: AppRoute,
    options?: {
      preselectedService?: string;
      preselectedPackage?: string;
      preselectedCountry?: string;
    },
  ) => void;
}

export function ServicesPage({ focusServiceId, onNavigate }: ServicesPageProps) {
  useEffect(() => {
    if (!focusServiceId) return;
    const el = document.getElementById(`service-${focusServiceId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [focusServiceId]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 space-y-16">
      <header className="max-w-2xl space-y-4">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
          VEXORA DIGITAL SOLUTIONS
        </p>
        <h1
          className="font-display font-bold tracking-tight text-white leading-[1.1]"
          style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
        >
          Our Services
        </h1>
        <p className="text-base leading-relaxed text-[#C8CED8] sm:text-lg">
          Explore our range of digital services designed to help businesses establish,
          improve, and grow their online presence across local and international markets.
        </p>
      </header>

      <div className="space-y-8">
        {SERVICES_LIST.map((service, index) => {
          const isReversed = index % 2 === 1;
          const isHighlighted = focusServiceId === service.id;

          return (
            <section
              key={service.id}
              id={`service-${service.id}`}
              className={`rounded-2xl border bg-[#071426]/65 p-6 sm:p-8 lg:p-10 transition-colors ${
                isHighlighted ? 'border-[#00C8FF]/70' : 'border-white/10'
              }`}
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div
                  className={`lg:col-span-7 space-y-5 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#087BFF]/35 bg-[#087BFF]/15 text-[#00C8FF]">
                      <ServiceIcon variant={service.visualVariant} className="h-5 w-5" />
                    </div>
                    <div className="text-xs font-mono text-[#C8CED8]/70 tabular-nums">
                      Service {service.index}
                    </div>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="text-base leading-relaxed text-[#C8CED8]">
                    {service.detailedDescription}
                  </p>

                  {/* Key Deliverables & Business Benefits */}
                  <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-5 sm:grid-cols-2">
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold tracking-wider text-[#00C8FF]">
                        Key Deliverables
                      </h3>
                      <ul className="space-y-2 text-sm text-white/90">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#087BFF]"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold tracking-wider text-[#00C8FF]">
                        Benefits for Businesses
                      </h3>
                      <ul className="space-y-2 text-sm text-[#C8CED8]">
                        {service.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2.5">
                            <Sparkles
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#00C8FF]"
                              aria-hidden="true"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <span className="text-xs text-[#C8CED8]/80">
                      {service.deliverableSummary}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('/contact', { preselectedService: service.title })
                      }
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#087BFF] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#00C8FF] hover:text-[#05070D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
                    >
                      <span>Get a Quote</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ArchitecturalPreview
                    variant={service.visualVariant}
                    label={`${service.title} visual diagram`}
                  />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Full Pricing Section on Services Page */}
      <div className="border-t border-white/10 pt-14">
        <PricingSection onNavigate={onNavigate} />
      </div>
    </div>
  );
}
