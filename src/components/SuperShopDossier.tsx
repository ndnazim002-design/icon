import React from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  SUPER_SHOP_BROCHURE_IMAGE,
} from '../data/divisions';

interface SuperShopDossierProps {
  onInspectBrochure: (project: PortfolioProject) => void;
  onInquireSuperShop: () => void;
}

const SHARE_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Verified Everyday Quality',
    description:
      'Trusted national and international consumer brands under rigorous quality assurance.',
  },
  {
    index: '02',
    title: 'Disciplined Value Pricing',
    description:
      'Direct supply-chain sourcing designed to protect household purchasing power.',
  },
  {
    index: '03',
    title: 'Everything Under One Roof',
    description:
      'Fresh groceries, household staples, personal care, and electronics in one modern format.',
  },
  {
    index: '04',
    title: 'Long-Term Shareholder Governance',
    description:
      'Transparent 1-year share cycle backed by a multi-sector corporate group.',
  },
];

export const SuperShopDossier: React.FC<SuperShopDossierProps> = ({
  onInspectBrochure,
  onInquireSuperShop,
}) => {
  const superShopFlagship =
    PORTFOLIO_PROJECTS.find((p) => p.id === 'iconic-super-shop-flagship') ||
    PORTFOLIO_PROJECTS[0];

  return (
    <section
      id="super-shop-dossier"
      className="bg-white text-[#0F172A] py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Structured Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8E6D2F] uppercase mb-3">
              Retail &amp; Shareholder Program
            </p>
            <h2
              className="font-display text-3xl lg:text-5xl font-semibold text-[#0B111A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Iconic Super Shop — Retail &amp; Share Offering
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Integrating consumer retail operations with community capital participation—delivering
            daily essentials and structured 1-year shareholder returns.
          </p>
        </div>

        {/* 12-Column Structured Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-stretch">
          {/* Left 6 Columns: Official Attached Brochure Showcase */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 bg-[#F3F4F6] border border-slate-200 p-4 lg:p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-slate-200 text-xs">
                <span className="font-mono text-slate-600">
                  OFFICIAL CORPORATE BROCHURE
                </span>
                <button
                  type="button"
                  onClick={() => onInspectBrochure(superShopFlagship)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0B111A] hover:text-[#8E6D2F] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Inspect Full Brochure</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onInspectBrochure(superShopFlagship)}
                className="group relative w-full overflow-hidden border border-slate-200 bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
                aria-label="Inspect full Iconic Super Shop brochure"
              >
                <img
                  src={SUPER_SHOP_BROCHURE_IMAGE}
                  alt="Iconic Super Shop corporate share offering brochure featuring fresh groceries, tote branding, and BDT 10,000 1-year share details"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </button>

              <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                <span>Iconic Super Shop · Smart Investment, Smart Future</span>
                <span className="font-mono text-[#0B111A] font-medium tabular-nums">
                  BDT 10,000 / Share
                </span>
              </div>
            </div>
          </div>

          {/* Right 6 Columns: Structured Institutional Terms & Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Structured 2x2 Key Terms Ledger */}
              <div className="grid grid-cols-2 border border-slate-200 divide-x divide-y divide-slate-200 mb-8">
                <div className="p-5 bg-[#F8F9FA]">
                  <div className="text-xs text-slate-500 mb-1">Share Unit Price</div>
                  <div className="font-display text-2xl lg:text-3xl font-semibold text-[#0B111A] tabular-nums">
                    BDT 10,000
                  </div>
                </div>
                <div className="p-5 bg-[#F8F9FA]">
                  <div className="text-xs text-slate-500 mb-1">Share Maturity Term</div>
                  <div className="font-display text-2xl lg:text-3xl font-semibold text-[#0B111A] tabular-nums">
                    1 Year
                  </div>
                </div>
                <div className="p-5 bg-white">
                  <div className="text-xs text-slate-500 mb-1">Merchandise Scope</div>
                  <div className="text-sm font-semibold text-[#0B111A]">
                    Grocery, Home &amp; Electronics
                  </div>
                </div>
                <div className="p-5 bg-white">
                  <div className="text-xs text-slate-500 mb-1">Operational Backing</div>
                  <div className="text-sm font-semibold text-[#0B111A]">
                    Iconic Group Supply Chain
                  </div>
                </div>
              </div>

              {/* Structured 4-Row Pillar List */}
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {SHARE_HIGHLIGHTS.map((item) => (
                  <div key={item.index} className="py-4 flex items-start gap-4">
                    <span className="text-xs font-mono text-[#8E6D2F] tabular-nums pt-0.5 shrink-0">
                      {item.index}.
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#0B111A] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onInquireSuperShop}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#0B111A] hover:bg-[#1A2536] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
              >
                <span>Request Share Offering Dossier</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onInspectBrochure(superShopFlagship)}
                className="px-5 py-3 text-sm font-semibold text-[#0B111A] border border-slate-300 hover:border-[#0B111A] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Full Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
