/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PortfolioProject, SectorId } from './data/divisions';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SectorsShowcase } from './components/SectorsShowcase';
import { PortfolioFilter, PortfolioGrid } from './components/PortfolioGrid';
import { SuperShopDossier } from './components/SuperShopDossier';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';

export default function App() {
  const [hoveredSectorId, setHoveredSectorId] = useState<SectorId>('building-development');
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('all');
  const [modalProject, setModalProject] = useState<PortfolioProject | null>(null);
  const [inquirySector, setInquirySector] = useState<SectorId | 'multi-sector'>(
    'building-development'
  );

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSectorFromHero = (sectorId: SectorId) => {
    setHoveredSectorId(sectorId);
    scrollToElement('sectors');
  };

  const handleOpenDivisionPortfolio = (sectorId: SectorId) => {
    setPortfolioFilter(sectorId);
    scrollToElement('portfolio');
  };

  const handleInquireDivision = (sectorId: SectorId | 'multi-sector') => {
    setInquirySector(sectorId);
    scrollToElement('consultation');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B111A] text-[#F4F5F7]">
      <Navbar onOpenInquiry={() => handleInquireDivision('multi-sector')} />

      <main className="flex-1">
        <HeroSection
          onSelectSector={handleSelectSectorFromHero}
          onExplorePortfolio={() => {
            setPortfolioFilter('all');
            scrollToElement('portfolio');
          }}
        />

        <SectorsShowcase
          activeSectorId={hoveredSectorId}
          onHoverSector={setHoveredSectorId}
          onOpenDivisionPortfolio={handleOpenDivisionPortfolio}
          onInspectProject={setModalProject}
        />

        <PortfolioGrid
          activeFilter={portfolioFilter}
          onFilterChange={setPortfolioFilter}
          onInspectProject={setModalProject}
        />

        <SuperShopDossier
          onInspectBrochure={setModalProject}
          onInquireSuperShop={() => handleInquireDivision('super-shop')}
        />

        <ConsultationSection selectedSectorId={inquirySector} />
      </main>

      <Footer onSelectDivision={handleOpenDivisionPortfolio} />

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
        onInquireDivision={(sectorId) => handleInquireDivision(sectorId)}
      />
    </div>
  );
}
