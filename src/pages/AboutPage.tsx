import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  Globe,
  Handshake,
  PhoneCall,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  AGENCY_INFO,
  CORE_VALUES,
  TEAM_MEMBERS,
  type TeamMember,
} from '../config/agencyConfig';
import type { AppRoute } from '../utils/portfolioFilter';

function TeamRoleIcon({ iconKey }: { iconKey: TeamMember['iconKey'] }) {
  switch (iconKey) {
    case 'developer':
      return <Code2 className="h-5 w-5 text-[#00C8FF]" aria-hidden="true" />;
    case 'qa':
      return <ShieldCheck className="h-5 w-5 text-[#00C8FF]" aria-hidden="true" />;
    case 'relations':
      return <Handshake className="h-5 w-5 text-[#00C8FF]" aria-hidden="true" />;
    case 'outreach':
      return <PhoneCall className="h-5 w-5 text-[#00C8FF]" aria-hidden="true" />;
  }
}

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 space-y-16 sm:space-y-20">
      {/* Introduction */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
            {AGENCY_INFO.businessModel} · {AGENCY_INFO.serviceAvailability}
          </p>
          <h1
            className="font-display font-bold tracking-tight text-white leading-[1.1]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
          >
            About VEXORA DIGITAL
          </h1>
          <p className="text-base leading-relaxed text-[#C8CED8] sm:text-lg max-w-2xl">
            VEXORA DIGITAL is a digital solutions agency built around creativity, innovation,
            and quality. Our goal is to help businesses establish and strengthen their digital
            presence through modern technology and professional services.
          </p>

          <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#071426]/65 p-4 text-sm text-[#C8CED8]">
            <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#00C8FF]" aria-hidden="true" />
            <div>
              <span className="font-semibold text-white">Remote Collaboration Worldwide:</span>{' '}
              Based in Pakistan with online project delivery for clients across{' '}
              {AGENCY_INFO.internationalRegions.join(', ')}.
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-[#071426]/65 p-5 sm:p-6">
            <img
              src={AGENCY_INFO.bannerPath}
              alt="VEXORA DIGITAL Official Promotional Banner"
              className="w-full h-auto rounded-xl object-contain"
            />
            <p className="mt-3 text-xs text-[#C8CED8]/80 text-center">
              {AGENCY_INFO.name} · {AGENCY_INFO.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#071426]/65 p-7 sm:p-8 space-y-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#087BFF]/35 bg-[#087BFF]/10 text-[#00C8FF]">
            <Target className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">Our Mission</h2>
          <p className="text-base leading-relaxed text-[#C8CED8]">
            To empower businesses with professional digital solutions that help transform ideas
            into meaningful digital experiences.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#071426]/65 p-7 sm:p-8 space-y-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#087BFF]/35 bg-[#087BFF]/10 text-[#00C8FF]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">Our Vision</h2>
          <p className="text-base leading-relaxed text-[#C8CED8]">
            To become a trusted digital solutions partner for businesses by delivering
            innovative, reliable, and high-quality digital experiences.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white">
            Our Core Values
          </h2>
          <p className="text-base text-[#C8CED8]">
            The principles that guide our remote collaboration and project delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((value) => (
            <article
              key={value.index}
              className="rounded-2xl border border-white/10 bg-[#05070D]/90 p-6 space-y-3 transition-colors hover:border-[#087BFF]/50"
            >
              <span className="font-mono text-xs text-[#00C8FF] tabular-nums">
                {value.index}
              </span>
              <h3 className="font-display text-xl font-semibold text-white">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#C8CED8]/85">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Our Four-Member Team */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
            LEADERSHIP &amp; SPECIALISTS
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white">
            Meet The Team Behind VEXORA DIGITAL
          </h2>
          <p className="text-base leading-relaxed text-[#C8CED8]">
            A dedicated four-member team combining web development, quality assurance,
            client relations, and direct sales outreach.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#071426]/65 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087BFF]/60 hover:bg-[#071426]"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 rounded-xl object-cover border border-white/15"
                    />
                  ) : (
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#087BFF]/40 bg-gradient-to-br from-[#087BFF]/20 to-[#05070D] transition-colors group-hover:border-[#00C8FF]/60"
                      aria-hidden="true"
                    >
                      <TeamRoleIcon iconKey={member.iconKey} />
                    </div>
                  )}
                  <span className="font-mono text-xs text-[#C8CED8]/60 tabular-nums">
                    Team {member.index}
                  </span>
                </div>

                <div className="space-y-1.5 min-h-[64px]">
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium leading-relaxed text-[#00C8FF]">
                    {member.position}
                  </p>
                </div>

                <div className="space-y-2.5 border-t border-white/10 pt-4">
                  <div className="text-xs font-semibold text-[#C8CED8]/80">
                    Responsibilities
                  </div>
                  <ul className="space-y-2 text-xs leading-relaxed text-[#C8CED8]">
                    {member.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#087BFF]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-2xl border border-white/10 bg-[#071426]/60 p-8 sm:p-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-white">
            Ready to Work Directly With Our Team?
          </h2>
          <p className="text-sm text-[#C8CED8]">
            Share your goals and collaborate directly with our developer, QA, client
            relations, and outreach specialists online.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#087BFF] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#00C8FF] hover:text-[#05070D]"
        >
          <span>Start a Conversation</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
