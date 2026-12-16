import React, { useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../config/agencyConfig';
import { ArchitecturalPreview } from '../components/ServiceVisual';
import { ResilientImage } from '../components/ResilientImage';
import { filterPortfolioProjects, type AppRoute } from '../utils/portfolioFilter';

interface PortfolioPageProps {
  onNavigate: (route: AppRoute, options?: { preselectedService?: string }) => void;
}

export function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Projects');
  const [selectedConcept, setSelectedConcept] = useState<PortfolioProject | null>(null);

  const visibleProjects = filterPortfolioProjects(PORTFOLIO_PROJECTS, activeCategory);
  const featuredLiveDemos =
    activeCategory === 'All Projects' || activeCategory === 'Websites'
      ? visibleProjects.filter((p) => Boolean(p.projectUrl))
      : [];
  const featuredIds = new Set(featuredLiveDemos.map((p) => p.id));
  const gridProjects = visibleProjects.filter((p) => !featuredIds.has(p.id));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 space-y-12">
      <header className="max-w-2xl space-y-4">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#00C8FF]">
          SELECTED WORK &amp; CONCEPTS
        </p>
        <h1
          className="font-display font-bold tracking-tight text-white leading-[1.1]"
          style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
        >
          Our Portfolio
        </h1>
        <p className="text-base leading-relaxed text-[#C8CED8] sm:text-lg">
          Explore selected projects and live concept demonstrations that reflect our visual
          standards, responsive architecture, and technical capabilities.
        </p>
      </header>

      {/* Interactive Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Portfolio categories"
        className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
      >
        {PORTFOLIO_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF] ${
                isActive
                  ? 'bg-[#087BFF] text-white'
                  : 'border border-white/10 bg-[#071426]/70 text-[#C8CED8] hover:border-white/25 hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Featured Live Demo Concept Showcases */}
      {featuredLiveDemos.length > 0 && (
        <section aria-label="Live concept demonstrations" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredLiveDemos.map((demo) => (
            <article
              key={demo.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#087BFF]/45 bg-gradient-to-br from-[#071426] via-[#05070D] to-[#071426] p-6 sm:p-7"
            >
              <div className="space-y-5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15 bg-[#05070D]">
                  <ResilientImage
                    src={demo.imageUrl || ''}
                    alt={`${demo.name} website concept preview`}
                    fallbackTitle={demo.name}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#C8CED8]/85">
                    <span>{demo.displayCategory || demo.category}</span>
                    {demo.projectType && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{demo.projectType}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#00C8FF]">
                      {demo.conceptLabel || 'Concept / Demo Project'}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {demo.name}
                  </h2>

                  <p className="text-sm leading-relaxed text-[#C8CED8] sm:text-base">
                    {demo.description}
                  </p>

                  <div className="pt-1">
                    <p className="text-xs font-semibold tracking-wide text-white/90 mb-2">
                      Key Features
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#C8CED8]/80">
                      {demo.deliverables.map((item, idx) => (
                        <React.Fragment key={item}>
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <span>{item}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={demo.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#087BFF] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#00C8FF] hover:text-[#05070D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8FF]"
                >
                  <span>{demo.ctaLabel || 'View Live Demo'}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', {
                      preselectedService: 'Website Design & Development',
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-[#05070D]/80 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                >
                  <span>Request Similar Website</span>
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Portfolio Grid or Coming Soon State */}
      {visibleProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#071426]/60 p-10 text-center space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">
            New Projects Coming Soon
          </h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-[#C8CED8]">
            We are currently preparing new showcases in the {activeCategory} category. Have a
            project you would like to launch with our team?
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#087BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00C8FF] hover:text-[#05070D]"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        gridProjects.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#071426]/65 p-5 transition-colors hover:border-[#087BFF]/60"
              >
                <div>
                  {project.imageUrl ? (
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#05070D]">
                      <ResilientImage
                        src={project.imageUrl}
                        alt={project.name}
                        fallbackTitle={project.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <ArchitecturalPreview
                      variant={project.visualVariant}
                      label={`${project.name} preview`}
                    />
                  )}

                  <div className="mt-5 space-y-2.5">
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

                    <h2 className="font-display text-xl font-bold text-white">
                      {project.name}
                    </h2>

                    <p className="text-sm leading-relaxed text-[#C8CED8]/90">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-[#C8CED8]/70">
                      {project.deliverables.map((item, idx) => (
                        <React.Fragment key={item}>
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <span>{item}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  {project.projectUrl ? (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#00C8FF] hover:text-white"
                    >
                      <span>{project.ctaLabel || 'View Live Demo'}</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedConcept(project)}
                      className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#00C8FF] hover:text-white"
                    >
                      <span>{project.ctaLabel || 'View Project'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )
      )}

      {/* Honest Upcoming Work Banner */}
      <div className="rounded-2xl border border-white/10 bg-[#05070D]/90 p-6 sm:p-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h3 className="font-display text-lg font-semibold text-white">
            New Projects Coming Soon
          </h3>
          <p className="text-sm text-[#C8CED8]/85">
            Demonstrations labeled Concept Project or Concept / Demo Project showcase our
            design and engineering standards honestly without fabricated client testimonials.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-[#071426] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:border-[#00C8FF] hover:text-[#00C8FF]"
        >
          <span>Start Your Project</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Concept Project Detail Dialog */}
      {selectedConcept && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="concept-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#071426] p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#C8CED8]/80">
                  <span>{selectedConcept.displayCategory || selectedConcept.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#00C8FF]">
                    {selectedConcept.conceptLabel || 'Concept Project'}
                  </span>
                </div>
                <h2
                  id="concept-modal-title"
                  className="font-display text-2xl font-bold text-white"
                >
                  {selectedConcept.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedConcept(null)}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#05070D] text-[#C8CED8] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {selectedConcept.imageUrl ? (
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#05070D]">
                <ResilientImage
                  src={selectedConcept.imageUrl}
                  alt={selectedConcept.name}
                  fallbackTitle={selectedConcept.name}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <ArchitecturalPreview
                variant={selectedConcept.visualVariant}
                label={`${selectedConcept.name} detailed preview`}
              />
            )}

            <p className="text-sm leading-relaxed text-[#C8CED8]">
              {selectedConcept.description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="text-xs text-[#C8CED8]/80">
                Deliverables: {selectedConcept.deliverables.join(' · ')}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedConcept(null);
                  onNavigate('/contact');
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#087BFF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#00C8FF] hover:text-[#05070D]"
              >
                <span>Request Similar Build</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
