import React from 'react';
import { BUSINESS_SECTORS, SectorId } from '../data/divisions';

interface FooterProps {
  onSelectDivision: (sectorId: SectorId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectDivision }) => {
  return (
    <footer className="bg-[#080D14] text-slate-400 py-12">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <div className="font-display text-2xl font-semibold text-white mb-1">
              Iconic Interior &amp; Construction Development
            </div>
            <p className="text-xs text-slate-400">
              Gulshan Avenue · Dhaka 1212 · Bangladesh
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            {BUSINESS_SECTORS.map((sector) => (
              <button
                key={sector.id}
                type="button"
                onClick={() => onSelectDivision(sector.id)}
                className="text-slate-300 hover:text-[#C9A45C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {sector.name}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            © {new Date().getFullYear()} Iconic Interior &amp; Construction Development. All
            rights reserved.
          </span>
          <span>
            Building Development · Interior · Furniture · Bank · Super Shop
          </span>
        </div>
      </div>
    </footer>
  );
};
