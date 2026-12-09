import React, { useState } from 'react';
import { Building2, Armchair, Landmark, ShoppingBag, Compass } from 'lucide-react';
import { SectorId, VisualVariant } from '../data/divisions';

interface DivisionVisualProps {
  variant: VisualVariant;
  sectorId: SectorId;
  title: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
  objectFit?: 'cover' | 'contain';
}

const SECTOR_ICONS: Record<SectorId, React.ComponentType<{ className?: string }>> = {
  'building-development': Building2,
  interior: Compass,
  furniture: Armchair,
  bank: Landmark,
  'super-shop': ShoppingBag,
};

export const DivisionVisual: React.FC<DivisionVisualProps> = ({
  variant,
  sectorId,
  title,
  imageSrc,
  imageAlt,
  className = '',
  objectFit = 'cover',
}) => {
  const [imgError, setImgError] = useState(false);
  const FallbackIcon = SECTOR_ICONS[sectorId];

  if (imageSrc && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#0E1621] ${className}`}>
        <img
          src={imageSrc}
          alt={imageAlt || title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
            objectFit === 'contain' ? 'object-contain bg-[#F4F5F7]' : 'object-cover object-center'
          }`}
        />
        {objectFit === 'cover' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B111A]/85 via-[#0B111A]/20 to-transparent"
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#0E1520] select-none ${className}`}
      role="img"
      aria-label={title}
    >
      {/* Architectural blueprint coordinate grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(201,164,92,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,164,92,0.14) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient directional lighting wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_72%_24%,rgba(201,164,92,0.18),transparent_55%)]"
      />

      {/* Bespoke architectural vector artwork per project variant */}
      <ArchitecturalArtwork variant={variant} fallbackIcon={FallbackIcon} />

      {/* Measured contrast scrim for overlaid metadata legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090E16]/90 via-[#090E16]/25 to-transparent"
      />
    </div>
  );
};

const ArchitecturalArtwork: React.FC<{
  variant: VisualVariant;
  fallbackIcon: React.ComponentType<{ className?: string }>;
}> = ({ variant, fallbackIcon: FallbackIcon }) => {
  switch (variant) {
    case 'tower':
    case 'residences':
    case 'logistics':
      return (
        <svg
          viewBox="0 0 800 540"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="towerGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1D2A3D" />
              <stop offset="100%" stopColor="#0C131E" />
            </linearGradient>
            <linearGradient id="brassBeam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7B572" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#9A7837" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Horizon architectural ground line */}
          <line x1="60" y1="455" x2="740" y2="455" stroke="#C9A45C" strokeOpacity="0.35" strokeWidth="1" />

          {variant === 'tower' && (
            <>
              {/* Secondary backdrop volume */}
              <rect x="425" y="135" width="150" height="320" fill="#111B29" stroke="#2D3E55" strokeWidth="1" />
              {/* Primary sculptural tower */}
              <polygon points="240,455 240,80 390,52 390,455" fill="url(#towerGrad)" stroke="#C9A45C" strokeOpacity="0.55" strokeWidth="1.2" />
              <polygon points="390,52 465,86 465,455 390,455" fill="#0E1724" stroke="#364B67" strokeWidth="1" />
              {/* Horizontal floor slab lines */}
              {Array.from({ length: 14 }).map((_, idx) => {
                const y = 105 + idx * 24;
                return (
                  <g key={idx}>
                    <line x1="252" y1={y} x2="378" y2={y - 6} stroke="#C9A45C" strokeOpacity={idx % 3 === 0 ? 0.5 : 0.2} strokeWidth="1" />
                    <line x1="396" y1={y - 6} x2="456" y2={y} stroke="#7A8FA8" strokeOpacity="0.22" strokeWidth="1" />
                  </g>
                );
              })}
              {/* Illuminated penthouse spine */}
              <rect x="386" y="52" width="4" height="403" fill="url(#brassBeam)" />
              {/* Elevation dimension lines */}
              <line x1="195" y1="52" x2="195" y2="455" stroke="#C9A45C" strokeOpacity="0.3" strokeDasharray="3 4" />
              <circle cx="195" cy="52" r="3" fill="#C9A45C" fillOpacity="0.7" />
              <circle cx="195" cy="455" r="3" fill="#C9A45C" fillOpacity="0.7" />
            </>
          )}

          {variant === 'residences' && (
            <>
              {/* Cantilevered horizontal limestone terraces */}
              {[0, 1, 2, 3, 4].map((tier) => {
                const y = 370 - tier * 58;
                const offset = (tier % 2) * 26;
                return (
                  <g key={tier}>
                    <rect
                      x={190 + offset}
                      y={y}
                      width={370 - offset}
                      height="44"
                      fill="#162131"
                      stroke="#C9A45C"
                      strokeOpacity="0.4"
                      strokeWidth="1.1"
                    />
                    <rect x={210 + offset} y={y + 8} width="120" height="28" fill="#0B111A" stroke="#394B63" strokeWidth="0.8" />
                    <rect x={346 + offset} y={y + 8} width="140" height="28" fill="#1C2B40" stroke="#C9A45C" strokeOpacity="0.3" strokeWidth="0.8" />
                    <line x1={182 + offset} y1={y + 44} x2={568} y2={y + 44} stroke="#D4B26E" strokeOpacity="0.55" strokeWidth="2" />
                  </g>
                );
              })}
            </>
          )}

          {variant === 'logistics' && (
            <>
              {/* Wide-span steel truss pavilion */}
              <rect x="130" y="235" width="540" height="220" fill="#121C2A" stroke="#3B4F6B" strokeWidth="1.2" />
              <polygon points="120,235 400,175 680,235" fill="#182538" stroke="#C9A45C" strokeOpacity="0.5" strokeWidth="1.2" />
              {Array.from({ length: 7 }).map((_, i) => {
                const x = 165 + i * 72;
                return (
                  <g key={i}>
                    <rect x={x} y="325" width="44" height="130" fill="#0B111A" stroke="#C9A45C" strokeOpacity="0.32" strokeWidth="1" />
                    <line x1={x} y1="235" x2={x + 22} y2="325" stroke="#4D6382" strokeOpacity="0.35" strokeWidth="1" />
                  </g>
                );
              })}
            </>
          )}
        </svg>
      );

    case 'atrium':
    case 'lounge':
    case 'boardroom':
      return (
        <svg
          viewBox="0 0 800 540"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="atriumLight" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#D7B572" stopOpacity="0.34" />
              <stop offset="70%" stopColor="#D7B572" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#0B111A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Perspective architectural interior corridor */}
          <polygon points="110,45 690,45 555,155 245,155" fill="#141E2C" stroke="#2B3C52" strokeWidth="1" />
          <polygon points="110,45 245,155 245,385 110,495" fill="#101824" stroke="#2D3F56" strokeWidth="1" />
          <polygon points="690,45 555,155 555,385 690,495" fill="#101824" stroke="#2D3F56" strokeWidth="1" />
          <polygon points="245,385 555,385 690,495 110,495" fill="#0D141F" stroke="#C9A45C" strokeOpacity="0.28" strokeWidth="1" />

          {/* Warm vertical architectural light shafts */}
          <polygon points="295,65 505,65 555,440 245,440" fill="url(#atriumLight)" />

          {/* Fluted travertine / walnut wall ribs */}
          {Array.from({ length: 6 }).map((_, i) => {
            const xL = 135 + i * 18;
            const xR = 665 - i * 18;
            return (
              <g key={i}>
                <line x1={xL} y1={65 + i * 14} x2={xL} y2={470 - i * 14} stroke="#C9A45C" strokeOpacity="0.28" strokeWidth="1.2" />
                <line x1={xR} y1={65 + i * 14} x2={xR} y2={470 - i * 14} stroke="#C9A45C" strokeOpacity="0.28" strokeWidth="1.2" />
              </g>
            );
          })}

          {/* Centerpiece sculptural focal volume */}
          {variant === 'atrium' && (
            <g>
              <rect x="295" y="185" width="210" height="175" fill="#172334" stroke="#C9A45C" strokeOpacity="0.5" strokeWidth="1.2" />
              <line x1="400" y1="185" x2="400" y2="360" stroke="#C9A45C" strokeOpacity="0.4" strokeWidth="1" />
              <ellipse cx="400" cy="415" rx="95" ry="18" fill="#182537" stroke="#C9A45C" strokeOpacity="0.5" strokeWidth="1.2" />
            </g>
          )}
          {variant === 'lounge' && (
            <g>
              <rect x="270" y="250" width="260" height="105" rx="6" fill="#182435" stroke="#C9A45C" strokeOpacity="0.45" strokeWidth="1.2" />
              <rect x="315" y="220" width="170" height="14" fill="#C9A45C" fillOpacity="0.3" />
              <ellipse cx="400" cy="400" rx="115" ry="20" fill="#131D2B" stroke="#647994" strokeWidth="1" />
            </g>
          )}
          {variant === 'boardroom' && (
            <g>
              <polygon points="275,410 315,310 485,310 525,410" fill="#1B283B" stroke="#C9A45C" strokeOpacity="0.6" strokeWidth="1.3" />
              <line x1="295" y1="155" x2="505" y2="155" stroke="#C9A45C" strokeOpacity="0.7" strokeWidth="2.5" />
            </g>
          )}
        </svg>
      );

    case 'walnut':
    case 'conference':
    case 'suite':
      return (
        <svg
          viewBox="0 0 800 540"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Atelier sculptural furniture silhouette & joinery drafting lines */}
          <line x1="120" y1="425" x2="680" y2="425" stroke="#C9A45C" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="400" cy="240" r="145" fill="none" stroke="#C9A45C" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="400" cy="240" r="195" fill="none" stroke="#475B78" strokeOpacity="0.22" strokeWidth="1" />

          {variant === 'walnut' && (
            <g>
              {/* Sculpted credenza & architectural lounge chair profile */}
              <rect x="210" y="260" width="380" height="72" rx="4" fill="#1B2636" stroke="#C9A45C" strokeOpacity="0.65" strokeWidth="1.4" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <line
                  key={i}
                  x1={235 + i * 47}
                  y1="268"
                  x2={235 + i * 47}
                  y2="324"
                  stroke="#C9A45C"
                  strokeOpacity="0.3"
                  strokeWidth="1.2"
                />
              ))}
              {/* Brass legs */}
              <rect x="245" y="332" width="6" height="93" fill="#C9A45C" fillOpacity="0.65" />
              <rect x="549" y="332" width="6" height="93" fill="#C9A45C" fillOpacity="0.65" />
              {/* Honed stone tabletop line */}
              <rect x="204" y="252" width="392" height="8" fill="#D9C398" fillOpacity="0.45" />
              {/* Decorative vessel silhouette */}
              <ellipse cx="320" cy="232" rx="22" ry="20" fill="#131C28" stroke="#C9A45C" strokeOpacity="0.55" strokeWidth="1.2" />
            </g>
          )}

          {variant === 'conference' && (
            <g>
              {/* 18-meter isometric table silhouette */}
              <polygon points="175,305 250,245 625,245 550,305" fill="#1D2A3C" stroke="#C9A45C" strokeOpacity="0.7" strokeWidth="1.4" />
              <polygon points="175,305 550,305 550,320 175,320" fill="#131D2B" stroke="#C9A45C" strokeOpacity="0.4" strokeWidth="1" />
              {/* Pedestal brass spines */}
              <rect x="275" y="320" width="36" height="105" fill="#162131" stroke="#C9A45C" strokeOpacity="0.5" strokeWidth="1.2" />
              <rect x="465" y="320" width="36" height="105" fill="#162131" stroke="#C9A45C" strokeOpacity="0.5" strokeWidth="1.2" />
            </g>
          )}

          {variant === 'suite' && (
            <g>
              {/* Hospitality headboard & fluted bedside pedestals */}
              <rect x="210" y="175" width="380" height="150" rx="6" fill="#162232" stroke="#C9A45C" strokeOpacity="0.45" strokeWidth="1.2" />
              <rect x="260" y="265" width="280" height="95" rx="4" fill="#1D2B3E" stroke="#C9A45C" strokeOpacity="0.6" strokeWidth="1.2" />
              <rect x="160" y="295" width="75" height="65" fill="#131C29" stroke="#536885" strokeWidth="1" />
              <rect x="565" y="295" width="75" height="65" fill="#131C29" stroke="#536885" strokeWidth="1" />
              <line x1="260" y1="360" x2="260" y2="425" stroke="#C9A45C" strokeOpacity="0.6" strokeWidth="3" />
              <line x1="540" y1="360" x2="540" y2="425" stroke="#C9A45C" strokeOpacity="0.6" strokeWidth="3" />
            </g>
          )}
        </svg>
      );

    case 'treasury':
    case 'escrow':
    case 'wealth':
      return (
        <svg
          viewBox="0 0 800 540"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Classical colonnade meets precision financial geometry */}
          <line x1="110" y1="450" x2="690" y2="450" stroke="#C9A45C" strokeOpacity="0.45" strokeWidth="1.2" />
          <rect x="170" y="120" width="460" height="28" fill="#182435" stroke="#C9A45C" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="150" y="422" width="500" height="28" fill="#151F2E" stroke="#C9A45C" strokeOpacity="0.4" strokeWidth="1.1" />

          {/* Six monumental columns */}
          {[0, 1, 2, 3, 4, 5].map((col) => {
            const x = 198 + col * 76;
            return (
              <g key={col}>
                <rect x={x} y="148" width="24" height="274" fill="#121C2A" stroke="#364A63" strokeWidth="1" />
                <line x1={x + 8} y1="154" x2={x + 8} y2="416" stroke="#C9A45C" strokeOpacity="0.24" strokeWidth="1" />
                <line x1={x + 16} y1="154" x2={x + 16} y2="416" stroke="#C9A45C" strokeOpacity="0.24" strokeWidth="1" />
              </g>
            );
          })}

          {/* Institutional vault / capital growth geometry */}
          <circle cx="400" cy="285" r="76" fill="#0B111A" fillOpacity="0.88" stroke="#C9A45C" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="400" cy="285" r="54" fill="none" stroke="#C9A45C" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 4" />
          <path d="M 355 305 L 385 280 L 408 292 L 446 254" fill="none" stroke="#D7B572" strokeWidth="2.2" />
          <circle cx="446" cy="254" r="4" fill="#D7B572" />
        </svg>
      );

    case 'hypermarket':
    case 'supplychain':
    case 'brochure':
    default:
      return (
        <svg
          viewBox="0 0 800 540"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Modern retail atrium & cold-chain architectural grid */}
          <rect x="130" y="135" width="540" height="310" fill="#111C29" stroke="#C9A45C" strokeOpacity="0.4" strokeWidth="1.2" />
          <line x1="130" y1="210" x2="670" y2="210" stroke="#C9A45C" strokeOpacity="0.35" strokeWidth="1" />
          {[0, 1, 2, 3].map((bay) => {
            const x = 165 + bay * 125;
            return (
              <g key={bay}>
                <rect x={x} y="240" width="95" height="205" fill="#0C141F" stroke="#2D4159" strokeWidth="1" />
                <line x1={x + 12} y1="275" x2={x + 83} y2="275" stroke="#C9A45C" strokeOpacity="0.35" strokeWidth="1.2" />
                <line x1={x + 12} y1="315" x2={x + 83} y2="315" stroke="#5E7490" strokeOpacity="0.35" strokeWidth="1" />
                <line x1={x + 12} y1="355" x2={x + 83} y2="355" stroke="#5E7490" strokeOpacity="0.35" strokeWidth="1" />
              </g>
            );
          })}
          <FallbackIcon className="hidden" />
        </svg>
      );
  }
};
