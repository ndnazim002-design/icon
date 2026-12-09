import React from 'react';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0B111A]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded-sm"
        >
          Iconic
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
        >
          <a
            href="#sectors"
            className="hover:text-white transition-colors duration-200 border-b border-transparent hover:border-[#C9A45C] py-1 whitespace-nowrap shrink-0"
          >
            Sectors
          </a>
          <a
            href="#portfolio"
            className="hover:text-white transition-colors duration-200 border-b border-transparent hover:border-[#C9A45C] py-1 whitespace-nowrap shrink-0"
          >
            Portfolio
          </a>
          <a
            href="#super-shop-dossier"
            className="hover:text-white transition-colors duration-200 border-b border-transparent hover:border-[#C9A45C] py-1 whitespace-nowrap shrink-0"
          >
            Super Shop
          </a>
          <a
            href="#consultation"
            className="hover:text-white transition-colors duration-200 border-b border-transparent hover:border-[#C9A45C] py-1 whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="px-4 py-2 text-xs font-semibold tracking-wide text-[#0B111A] bg-[#C9A45C] hover:bg-[#D8B672] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Request Consultation
          </button>
        </div>
      </div>
    </header>
  );
};
