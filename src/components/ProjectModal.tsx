import React, { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PortfolioProject, SectorId } from '../data/divisions';
import { DivisionVisual } from './DivisionVisual';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquireDivision: (sectorId: SectorId) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquireDivision,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#070B11]/85 backdrop-blur-sm flex items-center justify-center p-4 lg:p-8 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-white text-[#0F172A] border border-slate-200 shadow-2xl overflow-hidden my-auto"
          >
            {/* Modal Top Bar */}
            <div className="px-6 py-4 bg-[#0B111A] text-white flex items-center justify-between gap-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-300 min-w-0">
                <span className="font-semibold text-[#C9A45C] truncate">
                  {project.sectorLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums shrink-0">{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project detail modal"
                className="w-8 h-8 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Visual Stage */}
            <div className="aspect-[16/9] w-full bg-[#0E1520] border-b border-slate-200">
              <DivisionVisual
                variant={project.visualVariant}
                sectorId={project.sectorId}
                title={project.title}
                imageSrc={project.imageSrc}
                imageAlt={project.imageAlt}
                objectFit={project.imageSrc ? 'contain' : 'cover'}
              />
            </div>

            {/* Structured Case Study Content */}
            <div className="p-6 lg:p-8">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
                <div>
                  <div className="text-xs font-mono text-[#8E6D2F] mb-1.5 tabular-nums">
                    {project.metric}
                  </div>
                  <h3
                    id="modal-project-title"
                    className="font-display text-3xl lg:text-4xl font-semibold text-[#0B111A] tracking-tight"
                  >
                    {project.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm lg:text-base text-slate-600 leading-relaxed mb-8">
                {project.narrative}
              </p>

              {/* 4-Column Specification Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 mb-8">
                {project.specs.map((spec) => (
                  <div key={spec.label} className="p-4 bg-[#F8F9FA]">
                    <div className="text-[11px] text-slate-500 mb-1">
                      {spec.label}
                    </div>
                    <div className="text-xs font-semibold text-[#0B111A] tabular-nums">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-[#0B111A] transition-colors cursor-pointer"
                >
                  Close Monograph
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onInquireDivision(project.sectorId);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B111A] hover:bg-[#1A2536] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Inquire About {project.sectorLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
