import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BUSINESS_SECTORS,
  CONGLOMERATE_METRICS,
  SectorId,
} from '../data/divisions';

interface HeroSectionProps {
  onSelectSector: (sectorId: SectorId) => void;
  onExplorePortfolio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectSector,
  onExplorePortfolio,
}) => {
  const [hoveredTier, setHoveredTier] = useState<SectorId>('building-development');

  const activeTierSector =
    BUSINESS_SECTORS.find((s) => s.id === hoveredTier) || BUSINESS_SECTORS[0];

  return (
    <section id="top" className="bg-[#0B111A] text-[#F4F5F7] border-b border-white/10">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Structured Corporate Monograph Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#C9A45C] uppercase mb-5">
                Iconic Interior &amp; Construction Development
              </p>

              <h1
                className="font-display text-white font-semibold tracking-tight leading-[1.06] mb-6"
                style={{
                  fontSize: 'clamp(2.5rem, 4.3vw, 4.15rem)',
                  textWrap: 'balance',
                }}
              >
                Integrated Architecture, Capital, and Commerce.
              </h1>

              <p className="text-base lg:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
                A disciplined corporate conglomerate uniting five operating divisions—Building
                Development, Interior Architecture, Bespoke Furniture, Iconic Bank, and Iconic
                Super Shop—under one unified standard of execution.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={onExplorePortfolio}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#0B111A] bg-[#C9A45C] hover:bg-[#D8B672] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Division Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#sectors"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 hover:text-[#C9A45C] transition-colors duration-200 border-b border-white/20 hover:border-[#C9A45C] pb-0.5 whitespace-nowrap shrink-0"
              >
                <span>Inspect Five Divisions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Structured 5-Tier Architectural Conglomerate Elevation */}
          <div className="lg:col-span-6 flex">
            <div className="w-full h-full min-h-[380px] bg-[#101824] border border-white/10 p-6 lg:p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 mb-5">
                <span className="text-xs font-mono tracking-wider text-slate-400">
                  CORPORATE ARCHITECTURE MATRIX
                </span>
                <span className="text-xs font-mono text-[#C9A45C] tabular-nums">
                  05 OPERATING DIVISIONS
                </span>
              </div>

              {/* Interactive 5-Layer Architectural Stack */}
              <div className="space-y-2.5 my-auto" role="list" aria-label="Operating Divisions Matrix">
                {BUSINESS_SECTORS.map((sector) => {
                  const isActive = hoveredTier === sector.id;
                  return (
                    <motion.button
                      key={sector.id}
                      type="button"
                      onMouseEnter={() => setHoveredTier(sector.id)}
                      onFocus={() => setHoveredTier(sector.id)}
                      onClick={() => onSelectSector(sector.id)}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className={`w-full text-left px-4 py-3 border transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                        isActive
                          ? 'bg-[#172233] border-[#C9A45C]/70'
                          : 'bg-[#0D141F] border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          className={`text-xs font-mono tabular-nums shrink-0 ${
                            isActive ? 'text-[#C9A45C]' : 'text-slate-500'
                          }`}
                        >
                          {sector.index}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-white truncate">
                            {sector.name}
                          </div>
                          <div className="text-xs text-slate-400 truncate">
                            {sector.divisionTitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline text-xs font-mono text-slate-300 tabular-nums">
                          {sector.kpiValue}
                        </span>
                        <ArrowUpRight
                          className={`w-4 h-4 transition-colors duration-200 ${
                            isActive ? 'text-[#C9A45C]' : 'text-slate-500'
                          }`}
                        />
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Active Matrix Summary Footer */}
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
                <span className="truncate">
                  Active Sector: <strong className="text-slate-200 font-medium">{activeTierSector.name}</strong>
                </span>
                <span className="font-mono text-[#C9A45C] whitespace-nowrap shrink-0">
                  Hover or select any tier to preview
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Structured 4-Column KPI Strip */}
      <div className="border-t border-white/10 bg-[#0E1520]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {CONGLOMERATE_METRICS.map((item) => (
              <div key={item.label} className="py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <div className="font-display text-2xl lg:text-3xl font-semibold text-white tabular-nums mb-1">
                  {item.value}
                </div>
                <div className="text-xs text-slate-400 tracking-wide">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
