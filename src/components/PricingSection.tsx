import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import {
  PRICING_DISCLOSURES,
  PRICING_PACKAGES,
  type PricingMarket,
  type PricingPackage,
} from '../config/agencyConfig';
import type { AppRoute } from '../utils/portfolioFilter';

interface PricingSectionProps {
  compact?: boolean;
  onNavigate: (
    route: AppRoute,
    options?: {
      preselectedService?: string;
      preselectedPackage?: string;
      preselectedCountry?: string;
    },
  ) => void;
}

export function PricingSection({ compact = false, onNavigate }: PricingSectionProps) {
  const [market, setMarket] = useState<PricingMarket>('international');

  const handleSelectPackage = (pkg: PricingPackage) => {
    const priceLabel = market === 'pakistan' ? pkg.pkrPrice : pkg.usdPrice;
    onNavigate('/contact', {
      preselectedService: pkg.recommendedService,
      preselectedPackage: `${pkg.name} (${priceLabel})`,
      preselectedCountry: market === 'pakistan' ? 'Pakistan' : 'United States (USA)',
    });
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className={compact ? 'mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8' : 'space-y-10'}
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
            TRANSPARENT PACKAGE PRICING
          </p>
          <h2
            id="pricing-heading"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {compact ? 'Flexible Pricing for Local & Global Clients' : 'Website & Digital Package Pricing'}
          </h2>
          <p className="text-base leading-relaxed text-[#C8CED8]">
            Clear website packages for businesses in Pakistan and international clients across
            the USA, UK, UAE, Canada, and Australia—including first-year domain and hosting.
          </p>
        </div>

        {/* Interactive Market Switcher */}
        <div
          role="group"
          aria-label="Select pricing market"
          className="inline-flex self-start rounded-xl border border-white/15 bg-[#071426] p-1 lg:self-auto"
        >
          <button
            type="button"
            onClick={() => setMarket('pakistan')}
            aria-pressed={market === 'pakistan'}
            className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF] sm:text-sm ${
              market === 'pakistan'
                ? 'bg-[#087BFF] text-white'
                : 'text-[#C8CED8] hover:text-white'
            }`}
          >
            Pakistan (PKR)
          </button>
          <button
            type="button"
            onClick={() => setMarket('international')}
            aria-pressed={market === 'international'}
            className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF] sm:text-sm ${
              market === 'international'
                ? 'bg-[#087BFF] text-white'
                : 'text-[#C8CED8] hover:text-white'
            }`}
          >
            International (USD)
          </button>
        </div>
      </div>

      {/* 4 Package Architectural Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {PRICING_PACKAGES.map((pkg) => {
          const price = market === 'pakistan' ? pkg.pkrPrice : pkg.usdPrice;
          const isPopular = Boolean(pkg.isPopular);
          const isCustomQuote = pkg.pkrPrice === 'Custom Quote' || pkg.usdPrice === 'Custom Quote';

          return (
            <article
              key={pkg.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-200 ${
                isPopular
                  ? 'border-[#00C8FF]/70 bg-gradient-to-b from-[#071426] to-[#05070D]'
                  : 'border-white/10 bg-[#071426]/60 hover:border-[#087BFF]/55'
              }`}
            >
              <div className="space-y-4">
                <div className="min-h-[20px]">
                  {isPopular ? (
                    <span className="text-xs font-semibold tracking-wider text-[#00C8FF]">
                      Popular Package
                    </span>
                  ) : isCustomQuote ? (
                    <span className="text-xs text-[#C8CED8]/70">Tailored Quotation</span>
                  ) : (
                    <span className="text-xs text-[#C8CED8]/70">Package Rate</span>
                  )}
                </div>

                <h3 className="font-display text-lg font-bold text-white">
                  {pkg.name}
                </h3>

                <div className="font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                  {price}
                </div>

                <p className="text-xs leading-relaxed text-[#C8CED8]/90">
                  {pkg.summary}
                </p>

                <ul className="space-y-2.5 border-t border-white/10 pt-4 text-xs text-[#C8CED8]">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00C8FF]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4">
                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg)}
                  className={`inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF] ${
                    isPopular
                      ? 'bg-[#087BFF] text-white hover:bg-[#00C8FF] hover:text-[#05070D]'
                      : 'border border-white/15 bg-[#05070D] text-white hover:border-[#00C8FF] hover:text-[#00C8FF]'
                  }`}
                >
                  <span>{isCustomQuote ? 'Request a Custom Quote' : 'Inquire Now'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Clear Pricing Notes & Disclosures */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-[#05070D]/90 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00C8FF]" aria-hidden="true" />
            <div className="grid grid-cols-1 gap-x-8 gap-y-1.5 text-xs text-[#C8CED8]/85 sm:grid-cols-2">
              {PRICING_DISCLOSURES.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </div>

          {compact && (
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-[#00C8FF] whitespace-nowrap shrink-0 hover:text-white self-start lg:self-auto"
            >
              <span>Compare All Services</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
