import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe2,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  AGENCY_INFO,
  PORTFOLIO_PROJECTS,
  SERVICES_LIST,
  WHY_CHOOSE_FEATURES,
  WORKING_PROCESS,
} from '../config/agencyConfig';
import { ArchitecturalPreview, ServiceIcon } from '../components/ServiceVisual';
import { PricingSection } from '../components/PricingSection';
import { ResilientImage } from '../components/ResilientImage';
import type { AppRoute } from '../utils/portfolioFilter';

interface HomePageProps {
  onNavigate: (
    route: AppRoute,
    options?: {
      preselectedService?: string;
      preselectedPackage?: string;
      preselectedCountry?: string;
      focusServiceId?: string;
    },
  ) => void;
}

const FEATURE_ICONS = [Sparkles, ShieldCheck, Globe2, MessageSquare];

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 3);

  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10 vexora-grid-bg">
        {/* Subtle luxury ambient lighting */}
        <div
          className="pointer-events-none absolute -top-28 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#087BFF]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-1/6 h-80 w-80 rounded-full bg-[#00C8FF]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#00C8FF] sm:text-sm">
                {AGENCY_INFO.tagline}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Transforming Ideas Into Digital Excellence.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#C8CED8] sm:text-lg">
                We design and develop modern digital experiences that help businesses build
                their brand, connect with customers and grow online.
              </p>

              <p className="font-display text-base font-medium text-white/90 sm:text-lg">
                {AGENCY_INFO.slogan}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#087BFF] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#00C8FF] hover:text-[#05070D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/20 bg-[#071426]/80 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#00C8FF] hover:text-[#00C8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
                >
                  <span>Start Your Project</span>
                </button>
              </div>
            </div>

            {/* Hero Cinematic Workspace + Brand Device Showcase */}
            <div className="flex flex-col lg:col-span-6">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#071426]/75 p-4 backdrop-blur-md sm:p-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#05070D]">
                  <ResilientImage
                    src={AGENCY_INFO.heroWorkspaceImage}
                    alt="Modern VEXORA DIGITAL architectural design studio and web engineering workspace"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070D]/90 via-[#05070D]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#05070D]/85 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={AGENCY_INFO.logoPath}
                        alt="VEXORA DIGITAL Official Logo"
                        className="h-10 w-10 rounded-md object-contain shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-display text-sm font-bold text-white truncate">
                          {AGENCY_INFO.name}
                        </div>
                        <div className="text-xs text-[#C8CED8]/80 truncate">
                          {AGENCY_INFO.businessModel} · Online Worldwide
                        </div>
                      </div>
                    </div>
                    <span className="hidden sm:inline font-mono text-xs text-[#00C8FF] whitespace-nowrap shrink-0">
                      PKT · UTC+5
                    </span>
                  </div>
                </div>

                {/* Compact Core Capabilities Row */}
                <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 px-1 text-xs text-[#C8CED8] sm:grid-cols-3">
                  {SERVICES_LIST.map((service) => (
                    <div key={service.id} className="flex items-center gap-2 truncate">
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#087BFF]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{service.shortTitle}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. PROFESSIONAL AGENCY INTRODUCTION */}
      <section className="border-b border-white/10 bg-[#071426]/35">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
                REMOTE-BASED DIGITAL SOLUTIONS AGENCY
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Built for Businesses in Pakistan &amp; International Markets
              </h2>
              <p className="text-base leading-relaxed text-[#C8CED8]">
                {AGENCY_INFO.description} Operating remotely from Pakistan, our dedicated
                three-member team partners smoothly with clients across{' '}
                {AGENCY_INFO.internationalRegions.join(', ')}—combining responsive engineering,
                structured QA testing, and clear communication from initial brief to launch.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00C8FF] hover:text-white"
                >
                  <span>About VEXORA DIGITAL</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#05070D]/90 p-4">
                <img
                  src={AGENCY_INFO.bannerPath}
                  alt="VEXORA DIGITAL Official Brand Banner"
                  loading="lazy"
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR CORE SERVICES */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
              CORE CAPABILITIES
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our Digital Solutions
            </h2>
            <p className="text-base leading-relaxed text-[#C8CED8]">
              Everything your business needs to build a stronger digital presence.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00C8FF] hover:text-white self-start sm:self-auto whitespace-nowrap"
          >
            <span>Explore All Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#071426]/60 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-[#087BFF]/60 hover:bg-[#071426]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#087BFF]/30 bg-[#087BFF]/10 text-[#00C8FF] transition-colors group-hover:bg-[#087BFF] group-hover:text-white">
                    <ServiceIcon variant={service.visualVariant} className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-[#C8CED8]/60 tabular-nums">
                    {service.index}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-white">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#C8CED8]/90">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/services', { focusServiceId: service.id })
                  }
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00C8FF] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF] rounded"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. WHY CHOOSE VEXORA DIGITAL */}
      <section className="border-y border-white/10 bg-[#071426]/40">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
                AGENCY STANDARDS
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Why Choose VEXORA DIGITAL
              </h2>
              <p className="text-base text-[#C8CED8]">
                A focused three-member team committed to clarity, modern engineering, and
                dependable execution.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00C8FF] hover:text-white self-start sm:self-auto whitespace-nowrap"
            >
              <span>Meet Our Team</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_FEATURES.map((feature, idx) => {
              const Icon = FEATURE_ICONS[idx] ?? Sparkles;
              return (
                <div
                  key={feature.index}
                  className="rounded-2xl border border-white/10 bg-[#05070D]/85 p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#071426] text-[#00C8FF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-[#C8CED8]/50 tabular-nums">
                      {feature.index}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#C8CED8]/85">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PORTFOLIO PROJECTS */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
              SELECTED SHOWCASE
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Portfolio Projects
            </h2>
            <p className="text-base text-[#C8CED8]">
              Explore our concept and live demonstration builds highlighting web
              architecture, luxury visual systems, and responsive execution.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/portfolio')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00C8FF] hover:text-white self-start sm:self-auto whitespace-nowrap"
          >
            <span>View Full Portfolio</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#071426]/65 p-5 transition-colors duration-200 hover:border-[#087BFF]/60"
            >
              <div>
                {project.imageUrl ? (
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#05070D]">
                    <ResilientImage
                      src={project.imageUrl}
                      alt={`${project.name} preview`}
                      fallbackTitle={project.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <ArchitecturalPreview
                    variant={project.visualVariant}
                    label={`${project.name} concept visual`}
                  />
                )}

                <div className="mt-5 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#C8CED8]/80">
                    <span>{project.displayCategory || project.category}</span>
                    {project.isConcept && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#00C8FF]">
                          {project.conceptLabel || 'Concept Project'}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-white">
                    {project.name}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#C8CED8]/85">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                {project.projectUrl ? (
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#00C8FF] hover:text-white"
                  >
                    <span>{project.ctaLabel || 'View Live Demo'}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('/portfolio')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#00C8FF] hover:text-white"
                  >
                    <span>Explore Concept</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. OUR WORKING PROCESS */}
      <section className="border-y border-white/10 bg-[#071426]/35">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
              HOW WE WORK
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our Working Process
            </h2>
            <p className="text-base text-[#C8CED8]">
              A structured four-stage workflow designed for smooth remote collaboration across
              time zones.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKING_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#05070D]/90 p-6 space-y-3"
              >
                <div className="font-mono text-sm font-semibold text-[#00C8FF] tabular-nums">
                  {item.step}
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#C8CED8]/85">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRICING PREVIEW */}
      <PricingSection compact onNavigate={onNavigate} />

      {/* 7. CLIENT INQUIRY CTA */}
      <section className="mx-auto max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#087BFF]/35 bg-gradient-to-br from-[#071426] via-[#05070D] to-[#071426] p-8 sm:p-12 lg:p-14">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#087BFF]/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Have a Project in Mind?
              </h2>
              <p className="text-base leading-relaxed text-[#C8CED8]">
                Let&apos;s turn your ideas into something extraordinary. Our team is ready to
                help you take the next step.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#087BFF] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#00C8FF] hover:text-[#05070D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/20 bg-[#05070D]/80 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
