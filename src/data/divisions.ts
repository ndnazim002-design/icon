export type SectorId =
  | 'building-development'
  | 'interior'
  | 'furniture'
  | 'bank'
  | 'super-shop';

export type VisualVariant =
  | 'tower'
  | 'residences'
  | 'logistics'
  | 'atrium'
  | 'lounge'
  | 'boardroom'
  | 'walnut'
  | 'conference'
  | 'suite'
  | 'treasury'
  | 'escrow'
  | 'wealth'
  | 'brochure'
  | 'hypermarket'
  | 'supplychain';

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface PortfolioProject {
  id: string;
  sectorId: SectorId;
  sectorLabel: string;
  title: string;
  location: string;
  year: string;
  metric: string;
  summary: string;
  narrative: string;
  visualVariant: VisualVariant;
  imageSrc?: string;
  imageAlt?: string;
  featuredSpan?: boolean;
  specs: ProjectSpec[];
}

export interface BusinessSector {
  id: SectorId;
  index: string;
  name: string;
  shortName: string;
  divisionTitle: string;
  summary: string;
  kpiLabel: string;
  kpiValue: string;
  flagshipProjectId: string;
  highlights: string[];
}

export const SUPER_SHOP_BROCHURE_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-09-09_at_11.29.05_AM_5f08d161.jpeg';

export const BUSINESS_SECTORS: BusinessSector[] = [
  {
    id: 'building-development',
    index: '01',
    name: 'Building Development',
    shortName: 'Development',
    divisionTitle: 'Iconic Construction & Land Development',
    summary:
      'High-rise commercial towers, diplomatic residences, and structural steel-concrete masterplans engineered for generational permanence.',
    kpiLabel: 'Built Area Delivered',
    kpiValue: '18.4M sq ft',
    flagshipProjectId: 'meridian-corporate-tower',
    highlights: [
      'LEED Gold structural engineering and post-tensioned commercial slabs',
      'End-to-end land acquisition, piling, facade curtain-walling, and handover',
      'Seismic-resilient high-rise developments across Dhaka and Chattogram',
    ],
  },
  {
    id: 'interior',
    index: '02',
    name: 'Interior Architecture',
    shortName: 'Interior',
    divisionTitle: 'Iconic Interior Studio',
    summary:
      'Bespoke corporate headquarters, private banking lounges, and luxury residential environments crafted in travertine, walnut, and architectural bronze.',
    kpiLabel: 'Completed Spaces',
    kpiValue: '140+ Suites',
    flagshipProjectId: 'aurelia-executive-atrium',
    highlights: [
      'Turnkey MEP integration, acoustic paneling, and concealed lighting orchestration',
      'Book-matched Italian marble, travertine cladding, and custom brass joinery',
      'Dedicated design-build execution with single-point quality assurance',
    ],
  },
  {
    id: 'furniture',
    index: '03',
    name: 'Bespoke Furniture',
    shortName: 'Furniture',
    divisionTitle: 'Iconic Atelier & Millwork',
    summary:
      'Architectural furniture systems, hand-finished Burma teak dining suites, and executive boardroom installations manufactured in-house.',
    kpiLabel: 'Custom Editions',
    kpiValue: '3,200+ Pieces',
    flagshipProjectId: 'atelier-walnut-collection',
    highlights: [
      'Precision CNC joinery paired with traditional hand-rubbed oil finishes',
      'Full-grain saddle leather, honed stone tops, and brushed champagne brass',
      'Direct commercial procurement for hotels, embassies, and corporate offices',
    ],
  },
  {
    id: 'bank',
    index: '04',
    name: 'Iconic Bank & Capital',
    shortName: 'Bank',
    divisionTitle: 'Iconic Financial Holdings',
    summary:
      'Institutional merchant banking, construction escrow financing, private wealth advisory, and disciplined treasury management.',
    kpiLabel: 'Managed Capital',
    kpiValue: 'BDT 14.2B',
    flagshipProjectId: 'iconic-treasury-hq',
    highlights: [
      'Structured project finance for commercial real estate and retail expansion',
      'Private client portfolio stewardship and fixed-term corporate instruments',
      'ISO-compliant digital treasury settlement and institutional custody',
    ],
  },
  {
    id: 'super-shop',
    index: '05',
    name: 'Iconic Super Shop',
    shortName: 'Super Shop',
    divisionTitle: 'Iconic Retail & Consumer Goods',
    summary:
      'Modern multi-aisle urban hypermarkets delivering verified daily essentials under one roof, backed by transparent public share participation.',
    kpiLabel: 'Share Program',
    kpiValue: 'BDT 10,000 / Share',
    flagshipProjectId: 'iconic-super-shop-flagship',
    highlights: [
      'Curated groceries, household goods, personal care, and home electronics',
      'Accessible shareholder model: BDT 10,000 per share with 1-year structured term',
      'Direct farm-to-shelf cold-chain sourcing ensuring quality and fair pricing',
    ],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'meridian-corporate-tower',
    sectorId: 'building-development',
    sectorLabel: 'Building Development',
    title: 'The Meridian Corporate Tower',
    location: 'Gulshan Avenue, Dhaka',
    year: '2026',
    metric: '38 Floors · 640,000 sq ft',
    summary:
      'Flagship Grade-A commercial skyscraper featuring a double-glazed curtain wall, five subterranean parking levels, and a rooftop helipad.',
    narrative:
      'Designed as the headquarters benchmark for corporate Dhaka, The Meridian Tower pairs deep diaphragm-wall foundations with column-free floorplates. Double-skin low-emissivity glazing reduces solar heat gain by 34% while framing panoramic skyline views.',
    visualVariant: 'tower',
    featuredSpan: true,
    specs: [
      { label: 'Total Floor Area', value: '640,000 sq ft' },
      { label: 'Elevation', value: '38 Stories + 5 Basements' },
      { label: 'Structural Grade', value: 'BNBC Seismic Zone II Compliant' },
      { label: 'Certification', value: 'LEED Gold Pre-Certified' },
    ],
  },
  {
    id: 'baridhara-diplomatic-residences',
    sectorId: 'building-development',
    sectorLabel: 'Building Development',
    title: 'Baridhara Sovereign Residences',
    location: 'Baridhara Diplomatic Zone',
    year: '2025',
    metric: '14 Floors · 24 Sky Villas',
    summary:
      'Low-density full-floor residential development with private elevator foyers, cantilevered limestone terraces, and automated security.',
    narrative:
      'Built for diplomatic missions and executive families, each 4,800 sq ft residence spans an entire floorplate with acoustic isolation, dual service cores, and an indoor lap pool pavilion.',
    visualVariant: 'residences',
    specs: [
      { label: 'Residence Scale', value: '4,800 sq ft / Floor' },
      { label: 'Total Units', value: '24 Private Residences' },
      { label: 'Facade Material', value: 'Portuguese Limestone & Bronze' },
      { label: 'Completion', value: 'Q4 2025' },
    ],
  },
  {
    id: 'chattogram-logistics-hub',
    sectorId: 'building-development',
    sectorLabel: 'Building Development',
    title: 'Portway Commercial & Logistics Park',
    location: 'Chattogram Port Corridor',
    year: '2025',
    metric: '420,000 sq ft · Pre-Engineered',
    summary:
      'Integrated bonded warehouse, cold-storage terminal, and customs administrative complex serving retail and industrial imports.',
    narrative:
      'Constructed with high-load laser-screeded epoxy slabs and temperature-controlled bays, Portway serves both institutional freight clients and Iconic Super Shop regional distribution.',
    visualVariant: 'logistics',
    specs: [
      { label: 'Clear Span Height', value: '14.5 Meters' },
      { label: 'Floor Load Capacity', value: '8 Tons / sq m' },
      { label: 'Cold Chain Bays', value: '18 Automated Docks' },
      { label: 'Delivery Timeline', value: '16 Months Turnkey' },
    ],
  },
  {
    id: 'aurelia-executive-atrium',
    sectorId: 'interior',
    sectorLabel: 'Interior Architecture',
    title: 'Aurelia Executive Atrium & Penthouse',
    location: 'Banani Road 11, Dhaka',
    year: '2026',
    metric: '42,000 sq ft · Turnkey Fit-Out',
    summary:
      'Triple-height arrival gallery clad in fluted travertine, smoked European oak, and concealed linear brass illumination.',
    narrative:
      'Every surface inside the Aurelia Atrium was coordinated between Iconic Interior Studio and our in-house millwork atelier. Acoustic timber baffles conceal mechanical airflow while preserving warm gallery acoustics.',
    visualVariant: 'atrium',
    featuredSpan: true,
    specs: [
      { label: 'Interior Area', value: '42,000 sq ft' },
      { label: 'Primary Stone', value: 'Honed Roman Travertine' },
      { label: 'Lighting Spec', value: '2700K DALI Architectural Dimming' },
      { label: 'Execution Scope', value: 'Design + MEP + Millwork' },
    ],
  },
  {
    id: 'sovereign-banking-lounge',
    sectorId: 'interior',
    sectorLabel: 'Interior Architecture',
    title: 'Sovereign Private Banking Lounge',
    location: 'Motijheel Commercial Area',
    year: '2025',
    metric: '16,500 sq ft · Acoustic Grade-A',
    summary:
      'Discreet wealth advisory suites crafted with dark walnut wainscoting, acoustic glass partitions, and bespoke bronze screening.',
    narrative:
      'Designed specifically for Iconic Bank private client consultations, the lounge prioritizes speech privacy (STC 52 partitions) alongside serene museum-grade material restraint.',
    visualVariant: 'lounge',
    specs: [
      { label: 'Advisory Suites', value: '9 Private Soundproof Rooms' },
      { label: 'Acoustic Rating', value: 'STC 52 Double Glazing' },
      { label: 'Timber Finish', value: 'Quarter-Sawn American Walnut' },
      { label: 'Client Capacity', value: '120 Guests' },
    ],
  },
  {
    id: 'pan-pacific-boardroom',
    sectorId: 'interior',
    sectorLabel: 'Interior Architecture',
    title: 'Summit Corporate Boardroom Wing',
    location: 'Gulshan 2, Dhaka',
    year: '2024',
    metric: '11,200 sq ft · Integrated AV',
    summary:
      'Executive governance floor featuring a 28-seat stone-and-leather boardroom, translation booths, and panoramic lounge.',
    narrative:
      'Combines architectural stone geometry with invisible conferencing acoustics, recessed ceiling arrays, and motorized privacy glazing.',
    visualVariant: 'boardroom',
    specs: [
      { label: 'Boardroom Seating', value: '28 Executive Seats' },
      { label: 'Flooring', value: 'Pietra Grey Marble + Wool Carpet' },
      { label: 'AV Integration', value: '4K Dual Array + Acoustic Ceiling' },
      { label: 'Completion', value: 'Q3 2024' },
    ],
  },
  {
    id: 'atelier-walnut-collection',
    sectorId: 'furniture',
    sectorLabel: 'Bespoke Furniture',
    title: 'Atelier Collection 04 — Walnut & Brass',
    location: 'Iconic Flagship Showroom, Banani',
    year: '2026',
    metric: '140 Numbered Editions',
    summary:
      'Signature architectural furniture line uniting kiln-dried Burma teak, solid American walnut, and hand-patinated champagne brass.',
    narrative:
      'Created in our Gazipur precision joinery plant, Collection 04 bridges residential serenity and corporate authority—from cantilevered executive desks to sculpted lounge armchairs upholstered in Italian aniline leather.',
    visualVariant: 'walnut',
    featuredSpan: true,
    specs: [
      { label: 'Core Timber', value: 'FSC Burma Teak & American Walnut' },
      { label: 'Metalwork', value: 'CNC Milled Brushed Brass' },
      { label: 'Upholstery', value: 'Full-Grain Aniline Saddle Leather' },
      { label: 'Warranty', value: '15-Year Structural Joinery' },
    ],
  },
  {
    id: 'monolith-conference-system',
    sectorId: 'furniture',
    sectorLabel: 'Bespoke Furniture',
    title: 'Monolith Executive Conference System',
    location: 'Corporate Commissions Nationwide',
    year: '2025',
    metric: '18-Meter Modular Span',
    summary:
      'Flush-power integrated conference tables engineered with book-matched veneer tops and concealed steel structural spines.',
    narrative:
      'Engineered to support international boardrooms without visible cabling. Each table section locks into place with precision brass alignment pins.',
    visualVariant: 'conference',
    specs: [
      { label: 'Max Table Span', value: '18 Meters Seamless' },
      { label: 'Cable Routing', value: 'Concealed Pedestal Spine' },
      { label: 'Surface Coating', value: 'Matte Urethane Zero-Glare' },
      { label: 'Lead Time', value: '6 Weeks Custom Build' },
    ],
  },
  {
    id: 'verona-hospitality-suite',
    sectorId: 'furniture',
    sectorLabel: 'Bespoke Furniture',
    title: 'Verona Hospitality & Suite Program',
    location: 'Cox’s Bazar & Sylhet Resorts',
    year: '2025',
    metric: '260 Hotel Suites Furnished',
    summary:
      'Contract-grade bedroom headboards, fluted credenzas, and outdoor stone-top terrace tables manufactured at commercial scale.',
    narrative:
      'Built to withstand coastal humidity while retaining residential warmth through marine-grade timber sealants and solid brass hardware.',
    visualVariant: 'suite',
    specs: [
      { label: 'Suites Delivered', value: '260 Full Room Packages' },
      { label: 'Moisture Spec', value: 'Coastal Marine Sealant' },
      { label: 'Stone Inlays', value: 'Honed Travertine Tops' },
      { label: 'Durability', value: 'BIFMA Commercial Grade' },
    ],
  },
  {
    id: 'iconic-treasury-hq',
    sectorId: 'bank',
    sectorLabel: 'Iconic Bank & Capital',
    title: 'Iconic Merchant & Treasury Headquarters',
    location: 'Motijheel Financial District',
    year: '2026',
    metric: 'BDT 14.2B Assets Under Stewardship',
    summary:
      'Institutional banking core powering construction escrow, corporate syndicated lending, and high-yield private wealth desks.',
    narrative:
      'Iconic Bank & Capital anchors the group’s multi-sector ecosystem, providing transparent escrow governance for property buyers, working-capital lines for retail vendors, and structured investment instruments.',
    visualVariant: 'treasury',
    featuredSpan: true,
    specs: [
      { label: 'Managed Capital', value: 'BDT 14.2 Billion' },
      { label: 'Capital Adequacy', value: '16.8% Tier-1 Ratio' },
      { label: 'Corporate Clients', value: '480+ Institutional Accounts' },
      { label: 'Clearing Speed', value: 'Real-Time RTGS & Digital Settlement' },
    ],
  },
  {
    id: 'project-escrow-desk',
    sectorId: 'bank',
    sectorLabel: 'Iconic Bank & Capital',
    title: 'Construction Escrow & Project Finance Desk',
    location: 'Dhaka & Chattogram Corridors',
    year: '2025',
    metric: 'BDT 4.8B Active Development Loans',
    summary:
      'Milestone-verified financing linking real estate buyers, contractors, and institutional co-investors with full audit trails.',
    narrative:
      'Every tranche is released strictly against third-party structural inspection sign-offs, safeguarding both homeowner deposits and institutional capital.',
    visualVariant: 'escrow',
    specs: [
      { label: 'Active Escrow Volume', value: 'BDT 4.8 Billion' },
      { label: 'Projects Financed', value: '32 Commercial & Residential Sites' },
      { label: 'Audit Frequency', value: 'Monthly Engineering Verification' },
      { label: 'Default Rate', value: '0.0% Historical Loss' },
    ],
  },
  {
    id: 'private-wealth-network',
    sectorId: 'bank',
    sectorLabel: 'Iconic Bank & Capital',
    title: 'Private Wealth & Retail Banking Network',
    location: '14 Urban Flagship Branches',
    year: '2025',
    metric: '92,000+ Account Holders',
    summary:
      'Omnichannel retail banking, merchant settlement terminals for Super Shop partners, and fixed-income treasury certificates.',
    narrative:
      'Integrates high-touch relationship banking with instant mobile settlement across retail and real estate channels.',
    visualVariant: 'wealth',
    specs: [
      { label: 'Branch Footprint', value: '14 Architectural Flagships' },
      { label: 'Active Clients', value: '92,000+ Retail & HNW' },
      { label: 'Digital Uptime', value: '99.98% Annual Availability' },
      { label: 'Advisory Desk', value: 'Dedicated Wealth Managers' },
    ],
  },
  {
    id: 'iconic-super-shop-flagship',
    sectorId: 'super-shop',
    sectorLabel: 'Iconic Super Shop',
    title: 'Iconic Super Shop — Flagship Retail & Share Venture',
    location: 'Dhaka Metro & Regional Hubs',
    year: '2026',
    metric: 'BDT 10,000 / Share · 1-Year Term',
    summary:
      'Everyday essentials under one roof—quality-verified groceries, household goods, personal care, and electronics—paired with a structured 1-year shareholder participation program.',
    narrative:
      'Iconic Super Shop brings trusted daily commerce and community investment together. As presented in our official corporate share brochure ("স্মার্ট বিনিয়োগ স্মার্ট আগামী"), partners can participate at BDT 10,000 per share for a 1-year term backed by a stable, customer-first retail operation.',
    visualVariant: 'brochure',
    imageSrc: SUPER_SHOP_BROCHURE_IMAGE,
    imageAlt:
      'Iconic Super Shop official corporate share offering brochure showcasing fresh groceries, tote branding, and BDT 10,000 1-year share details',
    featuredSpan: true,
    specs: [
      { label: 'Share Unit Price', value: 'BDT 10,000 per Share' },
      { label: 'Investment Term', value: '1 Year Structured Cycle' },
      { label: 'Product Categories', value: 'Grocery · Home · Personal Care · Electronics' },
      { label: 'Core Mandate', value: 'Verified Quality & Fair Everyday Value' },
    ],
  },
  {
    id: 'uttara-hypermarket-hub',
    sectorId: 'super-shop',
    sectorLabel: 'Iconic Super Shop',
    title: 'Uttara Sector 7 Flagship Hypermarket',
    location: 'Uttara, Dhaka',
    year: '2025',
    metric: '28,000 sq ft · 14,500+ SKUs',
    summary:
      'Architectural retail flagship built by Iconic Development with chilled organic aisles, express checkout lanes, and home electronics.',
    narrative:
      'Engineered with natural daylight clerestories, low-energy refrigeration racks, and ergonomic aisle flow designed by Iconic Interior Studio.',
    visualVariant: 'hypermarket',
    specs: [
      { label: 'Retail Floorplate', value: '28,000 sq ft' },
      { label: 'Active Inventory', value: '14,500+ Verified SKUs' },
      { label: 'Daily Footfall', value: '3,400+ Households' },
      { label: 'Checkout Lanes', value: '16 Express & Digital POS' },
    ],
  },
  {
    id: 'cold-chain-organic-hub',
    sectorId: 'super-shop',
    sectorLabel: 'Iconic Super Shop',
    title: 'Integrated Cold-Chain & Organic Sourcing Hub',
    location: 'Gazipur & Savar Corridor',
    year: '2025',
    metric: '100% Traceable Fresh Produce',
    summary:
      'Direct-from-grower collection center and temperature-monitored sorting facility feeding all Iconic Super Shop locations.',
    narrative:
      'Eliminates intermediary markups so families receive fresher produce at disciplined prices while maintaining strict quality assurance.',
    visualVariant: 'supplychain',
    specs: [
      { label: 'Storage Zones', value: '-18°C to +12°C Multi-Zone' },
      { label: 'Partner Farms', value: '240+ Certified Growers' },
      { label: 'Dispatch Cycle', value: 'Daily 04:00 AM Fleet Delivery' },
      { label: 'Quality Standard', value: 'Batch-Tested Daily Arrivals' },
    ],
  },
];

export const CONGLOMERATE_METRICS = [
  { label: 'Built Area Delivered', value: '18.4M sq ft' },
  { label: 'Operating Divisions', value: '05 Sectors' },
  { label: 'Assets Under Stewardship', value: 'BDT 14.2B' },
  { label: 'Flagship Landmarks', value: '42+ Delivered' },
];
