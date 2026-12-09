import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BUSINESS_SECTORS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  SectorId,
} from '../data/divisions';
import { DivisionVisual } from './DivisionVisual';

export type PortfolioFilter = 'all' | SectorId;

interface PortfolioGridProps {
  activeFilter: PortfolioFilter;
  onFilterChange: (filter: PortfolioFilter) => void;
  onInspectProject: (project: PortfolioProject) => void;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({
  activeFilter,
  onFilterChange,
  onInspectProject,
}) => {
  const filteredProjects =
    activeFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.sectorId === activeFilter);

  const activeSectorInfo =
    activeFilter === 'all'
      ? null
      : BUSINESS_SECTORS.find((s) => s.id === activeFilter) || null;

  return (
    <section
      id="portfolio"
      className="bg-[#F8F9FA] text-[#0F172A] py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Structured Header & Segmented Filter Controls */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8 pb-10 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8E6D2F] uppercase mb-3">
              Interactive Division Portfolio
            </p>
            <h2
              className="font-display text-3xl lg:text-5xl font-semibold text-[#0B111A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Selected Works &amp; Institutional Ventures
            </h2>
          </div>

          {/* Interactive Filter Tabs (Segmented Control) */}
          <div
            role="tablist"
            aria-label="Filter Portfolio by Division"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 border border-slate-200 rounded-sm self-start xl:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => onFilterChange('all')}
              className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[#0B111A] text-white'
                  : 'text-slate-600 hover:text-[#0B111A]'
              }`}
            >
              All Divisions ({PORTFOLIO_PROJECTS.length})
            </button>

            {BUSINESS_SECTORS.map((sector) => {
              const isSelected = activeFilter === sector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(sector.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B111A] text-white'
                      : 'text-slate-600 hover:text-[#0B111A]'
                  }`}
                >
                  {sector.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Division Context Summary Bar when filtered */}
        {activeSectorInfo && (
          <div className="py-5 px-6 mt-8 bg-white border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-[#8E6D2F] mb-1">
                {activeSectorInfo.index} · {activeSectorInfo.divisionTitle}
              </div>
              <p className="text-sm text-slate-600 max-w-3xl">
                {activeSectorInfo.summary}
              </p>
            </div>
            <div className="shrink-0 text-left md:text-right">
              <div className="text-[11px] text-slate-500">{activeSectorInfo.kpiLabel}</div>
              <div className="font-display text-2xl font-semibold text-[#0B111A] tabular-nums">
                {activeSectorInfo.kpiValue}
              </div>
            </div>
          </div>
        )}

        {/* Structured Asymmetric Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isWide =
                activeFilter === 'all'
                  ? project.featuredSpan && index % 3 === 0
                  : index === 0;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onInspectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onInspectProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open case study for ${project.title}`}
                  className={`group bg-white border border-slate-200 hover:border-[#B8924A] transition-colors duration-200 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] ${
                    isWide ? 'md:col-span-2' : 'col-span-1'
                  }`}
                >
                  <div>
                    {/* Visual Container */}
                    <div
                      className={`relative overflow-hidden border-b border-slate-200 ${
                        isWide ? 'aspect-[16/8]' : 'aspect-[16/10]'
                      }`}
                    >
                      <DivisionVisual
                        variant={project.visualVariant}
                        sectorId={project.sectorId}
                        title={project.title}
                        imageSrc={project.imageSrc}
                        imageAlt={project.imageAlt}
                      />

                      <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                        <span className="text-xs font-mono text-[#E2C281] tabular-nums">
                          {project.metric}
                        </span>
                        <span className="w-8 h-8 bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white group-hover:bg-[#C9A45C] group-hover:text-[#0B111A] group-hover:border-[#C9A45C] transition-colors duration-200">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    {/* Structured Card Body (Unboxed metadata, zero pill badges) */}
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2.5">
                        <span className="font-semibold text-[#8E6D2F]">
                          {project.sectorLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[#0B111A] tracking-tight mb-2 group-hover:text-[#8E6D2F] transition-colors duration-200">
                        {project.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  {/* Structured Bottom Spec Preview */}
                  <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      {project.specs[0]?.label}:{' '}
                      <strong className="font-medium text-slate-800 tabular-nums">
                        {project.specs[0]?.value}
                      </strong>
                    </span>
                    <span className="font-semibold text-[#0B111A] group-hover:text-[#8E6D2F] transition-colors">
                      Case Study
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
