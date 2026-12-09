import React from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BUSINESS_SECTORS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  SectorId,
} from '../data/divisions';
import { DivisionVisual } from './DivisionVisual';

interface SectorsShowcaseProps {
  activeSectorId: SectorId;
  onHoverSector: (sectorId: SectorId) => void;
  onOpenDivisionPortfolio: (sectorId: SectorId) => void;
  onInspectProject: (project: PortfolioProject) => void;
}

export const SectorsShowcase: React.FC<SectorsShowcaseProps> = ({
  activeSectorId,
  onHoverSector,
  onOpenDivisionPortfolio,
  onInspectProject,
}) => {
  const activeSector =
    BUSINESS_SECTORS.find((s) => s.id === activeSectorId) || BUSINESS_SECTORS[0];

  const flagshipProject =
    PORTFOLIO_PROJECTS.find((p) => p.id === activeSector.flagshipProjectId) ||
    PORTFOLIO_PROJECTS[0];

  const sectorProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.sectorId === activeSector.id && p.id !== flagshipProject.id
  ).slice(0, 2);

  return (
    <section id="sectors" className="bg-[#0B111A] text-[#F4F5F7] py-20 lg:py-24 border-b border-white/10">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Structured Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#C9A45C] uppercase mb-3">
              Multi-Sector Divisions
            </p>
            <h2
              className="font-display text-3xl lg:text-5xl font-semibold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Five Specialized Pillars, One Corporate Standard
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md leading-relaxed">
            Hover over any division below to reveal its flagship architectural or institutional
            project preview and key specifications.
          </p>
        </div>

        {/* Structured 12-Column Interactive Hover-Reveal Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/10">
          {/* Left 5 Columns: Structured Sector Index */}
          <div className="lg:col-span-5 lg:border-r border-white/10 divide-y divide-white/10">
            {BUSINESS_SECTORS.map((sector) => {
              const isSelected = sector.id === activeSectorId;
              return (
                <div
                  key={sector.id}
                  onMouseEnter={() => onHoverSector(sector.id)}
                  onFocus={() => onHoverSector(sector.id)}
                  onClick={() => onHoverSector(sector.id)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  className={`group px-6 py-6 lg:py-7 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A45C] ${
                    isSelected ? 'bg-[#121B29]' : 'bg-[#0B111A] hover:bg-[#101824]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`text-xs font-mono tabular-nums transition-colors duration-200 ${
                          isSelected ? 'text-[#C9A45C]' : 'text-slate-500'
                        }`}
                      >
                        {sector.index}.
                      </span>
                      <h3
                        className={`font-display text-2xl font-semibold tracking-tight transition-colors duration-200 ${
                          isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'
                        }`}
                      >
                        {sector.name}
                      </h3>
                    </div>
                    <span
                      className={`text-xs font-mono tabular-nums whitespace-nowrap shrink-0 transition-colors duration-200 ${
                        isSelected ? 'text-[#C9A45C]' : 'text-slate-500'
                      }`}
                    >
                      {sector.kpiValue}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed pl-7 mb-3">
                    {sector.summary}
                  </p>

                  <div className="pl-7 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      {sector.divisionTitle}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenDivisionPortfolio(sector.id);
                      }}
                      className={`inline-flex items-center gap-1 font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'text-[#C9A45C] hover:text-[#E2C281]'
                          : 'text-slate-400 group-hover:text-white'
                      }`}
                    >
                      <span>View Division</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 7 Columns: Smooth Animated Flagship Preview Stage */}
          <div className="lg:col-span-7 bg-[#0E1520] p-6 lg:p-10 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={flagshipProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col h-full justify-between"
              >
                {/* Unboxed Metadata Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-white/10">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="font-mono text-[#C9A45C] tabular-nums">
                      {activeSector.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-white">{flagshipProject.sectorLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-400">{flagshipProject.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-400 tabular-nums">
                      {flagshipProject.year}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectProject(flagshipProject)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A45C] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Inspect Flagship</span>
                  </button>
                </div>

                {/* Flagship Visual Container */}
                <div
                  onClick={() => onInspectProject(flagshipProject)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onInspectProject(flagshipProject);
                    }
                  }}
                  aria-label={`Inspect flagship project: ${flagshipProject.title}`}
                  className="group relative aspect-[16/10] w-full border border-white/10 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                >
                  <DivisionVisual
                    variant={flagshipProject.visualVariant}
                    sectorId={flagshipProject.sectorId}
                    title={flagshipProject.title}
                    imageSrc={flagshipProject.imageSrc}
                    imageAlt={flagshipProject.imageAlt}
                    objectFit={flagshipProject.imageSrc ? 'cover' : 'cover'}
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6 flex flex-col justify-end">
                    <div className="text-xs font-mono text-[#D8B672] mb-1.5 tabular-nums">
                      Flagship Project · {flagshipProject.metric}
                    </div>
                    <h4 className="font-display text-2xl lg:text-3xl font-semibold text-white tracking-tight">
                      {flagshipProject.title}
                    </h4>
                  </div>
                </div>

                {/* Flagship Specifications & Secondary Division Works */}
                <div className="mt-6 space-y-6">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {flagshipProject.summary}
                  </p>

                  {/* Structured 2-Column Spec Table */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10">
                    {flagshipProject.specs.map((spec) => (
                      <div key={spec.label}>
                        <div className="text-[11px] text-slate-400 mb-1">
                          {spec.label}
                        </div>
                        <div className="text-xs font-medium text-white tabular-nums">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Secondary Projects in This Division */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <span className="text-slate-500">Additional Works:</span>
                      {sectorProjects.map((subProject) => (
                        <button
                          key={subProject.id}
                          type="button"
                          onClick={() => onInspectProject(subProject)}
                          className="text-slate-300 hover:text-[#C9A45C] underline underline-offset-4 decoration-white/20 hover:decoration-[#C9A45C] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {subProject.title}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenDivisionPortfolio(activeSector.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B111A] bg-[#C9A45C] hover:bg-[#D8B672] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Open {activeSector.shortName} Portfolio</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
