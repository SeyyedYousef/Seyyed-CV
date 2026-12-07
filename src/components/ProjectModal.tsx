import React, { useEffect } from 'react';
import { X, ArrowUpLeft } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0A0F1D]/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FFFFFF] border border-[#E2E6EE] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal Sticky Header */}
        <div className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-[#E2E6EE] bg-[#FFFFFF]">
          <div className="flex items-center gap-4 text-xs text-[#475569]">
            <span className="font-mono-code font-bold text-[#9A7432]">{project.year}</span>
            <span>·</span>
            <span>{project.categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره جزئیات پروژه"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0F1D] hover:text-[#9A7432] transition-colors cursor-pointer"
          >
            <span>بستن</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-10">
          <div>
            <h2
              id="modal-project-title"
              className="font-display-farsi text-2xl sm:text-4xl text-[#0A0F1D] leading-tight mb-3"
            >
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="aspect-[16/9] w-full overflow-hidden bg-[#0A0F1D] border border-[#E2E6EE]">
            <SafeImage
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#E2E6EE]">
            {project.impactMetrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-display-farsi text-2xl sm:text-3xl text-[#9A7432] mb-1">
                  {metric.value}
                </div>
                <div className="text-xs text-[#475569] font-medium mb-2">{metric.label}</div>
                <div className="w-full h-[2px] bg-[#E2E6EE] overflow-hidden">
                  <div className="h-full bg-[#0A0F1D] w-4/5" />
                </div>
              </div>
            ))}
          </div>

          {/* Challenge & Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="text-xs tracking-normal text-[#9A7432] font-bold">
                چالش فنی
              </h3>
              <p className="text-sm text-[#0A0F1D] leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xs tracking-normal text-[#9A7432] font-bold">
                معماری و راه‌حل
              </h3>
              <p className="text-sm text-[#0A0F1D] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Footer Stack & Links */}
          <div className="pt-6 border-t border-[#E2E6EE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="font-mono-code text-xs text-[#475569]">
              {project.techStack.join(' · ')}
            </div>
            <div className="flex items-center gap-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0A0F1D] hover:text-[#9A7432] transition-colors"
              >
                <span>مشاهده نسخه زنده</span>
                <ArrowUpLeft className="w-4 h-4 text-[#9A7432]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
