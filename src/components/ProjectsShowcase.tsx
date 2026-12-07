import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpLeft } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

const DARI_NUMS = ['۰۱', '۰۲', '۰۳', '۰۴', '۰۵', '۰۶'];

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({ onSelectProject }) => {
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [offsets, setOffsets] = useState<number[]>(() => PROJECTS.map(() => 0));
  const [reveals, setReveals] = useState<number[]>(() => PROJECTS.map(() => 1));

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const vh = window.innerHeight || 800;
          const nextOffsets: number[] = [];
          const nextReveals: number[] = [];

          itemRefs.current.forEach((el) => {
            if (!el) {
              nextOffsets.push(0);
              nextReveals.push(1);
              return;
            }
            const rect = el.getBoundingClientRect();
            const centerDelta = (rect.top + rect.height / 2 - vh / 2) / vh;
            const clampedDelta = Math.max(-1, Math.min(1, centerDelta));
            nextOffsets.push(clampedDelta);

            const distanceToCenter = Math.abs(clampedDelta);
            const revealProgress = Math.max(0, Math.min(1, 1.15 - distanceToCenter * 0.65));
            nextReveals.push(revealProgress);
          });

          setOffsets(nextOffsets);
          setReveals(nextReveals);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-28 sm:py-44 bg-[#0A0F1D] text-[#F8FAFC] border-b border-[#1E293B]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        {/* Section Header + Quick Exhibition Index Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#1E293B]">
          <div>
            <span className="block text-xs text-[#D4AF6A] font-bold tracking-normal mb-3">
              <span className="font-mono-code">۰۲</span> / مجموعه آثار اجرایی
            </span>
            <h2
              id="projects-heading"
              className="font-display-farsi text-[clamp(2.2rem,5vw,4.2rem)] leading-none text-[#F8FAFC]"
            >
              کارهای برگزیده
            </h2>
          </div>

          {/* Interactive Exhibition Index Bar */}
          <nav
            aria-label="فهرست سریع آثار"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#94A3B8]"
          >
            {PROJECTS.map((proj, idx) => (
              <React.Fragment key={proj.id}>
                <a
                  href={`#work-${proj.id}`}
                  className="group inline-flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
                >
                  <span className="font-mono-code text-[11px] text-[#D4AF6A]">
                    {DARI_NUMS[idx]}
                  </span>
                  <span>{proj.title.split('—')[0].trim()}</span>
                </a>
                {idx < PROJECTS.length - 1 && (
                  <span aria-hidden="true" className="text-[#1E293B]">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>

        {/* Asymmetric Architectural Exhibition Gallery */}
        <div className="divide-y divide-[#1E293B]">
          {PROJECTS.map((project, index) => {
            const delta = offsets[index] ?? 0;
            const reveal = reveals[index] ?? 1;
            const imgTranslateY = delta * -28;
            const frameScale = 0.96 + reveal * 0.04;
            const shortTitle = project.title.split('—')[0].trim();

            const layoutVariant = index % 3;

            return (
              <article
                key={project.id}
                id={`work-${project.id}`}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className="relative py-16 sm:py-28 group"
              >
                {/* Architectural Registration Crosshairs */}
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block absolute top-3 right-0 text-[10px] font-mono-code text-[#334155] select-none"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block absolute top-3 left-0 text-[10px] font-mono-code text-[#334155] select-none"
                >
                  +
                </span>

                {/* Top Row: Number, Title, Category/Year & Key Metric */}
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-10 sm:mb-12">
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span className="font-mono-code text-sm sm:text-base text-[#D4AF6A] font-semibold">
                      {DARI_NUMS[index] ?? `0${index + 1}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      data-cursor="مشاهده"
                      className="text-right font-display-farsi text-[clamp(2rem,4.8vw,4rem)] leading-tight text-[#F8FAFC] group-hover:text-[#D4AF6A] transition-colors cursor-pointer"
                    >
                      {shortTitle}
                    </button>
                  </div>

                  <div className="flex items-center gap-6 text-xs sm:text-sm text-[#94A3B8]">
                    <span>
                      {project.categoryLabel} · {project.year}
                    </span>
                    <span className="font-mono-code text-[#D4AF6A] font-bold">
                      {project.impactMetrics[0]?.value}
                    </span>
                  </div>
                </div>

                {/* Asymmetric Editorial Plate Framing */}
                {layoutVariant === 0 ? (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    data-cursor="مشاهده"
                    aria-label={`مشاهده جزئیات پروژه ${shortTitle}`}
                    style={{
                      transform: `scale(${frameScale.toFixed(3)})`,
                    }}
                    className="relative block w-full aspect-[16/9] overflow-hidden bg-[#111827] border border-[#1E293B] cursor-pointer focus:outline-none transition-transform duration-300 ease-out"
                  >
                    <div
                      className="w-full h-[114%] -mt-[3%] will-change-transform transition-transform duration-300 ease-out"
                      style={{
                        transform: `translate3d(0, ${imgTranslateY}px, 0)`,
                      }}
                    >
                      <SafeImage
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover object-center brightness-95 group-hover:scale-[1.03] group-hover:brightness-100 transition-all duration-700"
                      />
                    </div>
                    {/* Floating Glass Inspect Badge on Hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-5 left-5 z-10 flex items-center gap-2 px-4 py-2 bg-[#0A0F1D]/90 backdrop-blur-md border border-[#D4AF6A]/45 text-xs font-semibold text-[#F8FAFC] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                    >
                      <span>مطالعه معماری اثر</span>
                      <ArrowUpLeft className="w-3.5 h-3.5 text-[#D4AF6A]" />
                    </div>
                  </button>
                ) : layoutVariant === 1 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                    <div className="lg:col-span-9">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        data-cursor="مشاهده"
                        aria-label={`مشاهده جزئیات پروژه ${shortTitle}`}
                        style={{
                          transform: `scale(${frameScale.toFixed(3)})`,
                        }}
                        className="relative block w-full aspect-[16/10] overflow-hidden bg-[#111827] border border-[#1E293B] cursor-pointer focus:outline-none transition-transform duration-300 ease-out"
                      >
                        <div
                          className="w-full h-[114%] -mt-[3%] will-change-transform transition-transform duration-300 ease-out"
                          style={{
                            transform: `translate3d(0, ${imgTranslateY}px, 0)`,
                          }}
                        >
                          <SafeImage
                            src={project.image}
                            alt={project.imageAlt}
                            className="w-full h-full object-cover object-center brightness-95 group-hover:scale-[1.03] group-hover:brightness-100 transition-all duration-700"
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-5 left-5 z-10 flex items-center gap-2 px-4 py-2 bg-[#0A0F1D]/90 backdrop-blur-md border border-[#D4AF6A]/45 text-xs font-semibold text-[#F8FAFC] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                        >
                          <span>مطالعه معماری اثر</span>
                          <ArrowUpLeft className="w-3.5 h-3.5 text-[#D4AF6A]" />
                        </div>
                      </button>
                    </div>
                    <div className="lg:col-span-3 flex flex-col justify-between border-t border-[#1E293B] pt-5 space-y-6">
                      <div>
                        <span className="block text-[11px] font-mono-code uppercase tracking-widest text-[#94A3B8] mb-1">
                          دستاورد کلیدی
                        </span>
                        <p className="font-display-farsi text-3xl text-[#D4AF6A]">
                          {project.impactMetrics[0]?.value}
                        </p>
                        <p className="text-xs text-[#94A3B8] mt-1">
                          {project.impactMetrics[0]?.label}
                        </p>
                      </div>
                      <div className="border-t border-[#1E293B] pt-4">
                        <p className="text-xs text-[#94A3B8] leading-relaxed">
                          {project.role}
                        </p>
                        <p className="font-mono-code text-[11px] text-[#64748B] mt-2">
                          {project.techStack.slice(0, 3).join(' · ')}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF6A] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                        >
                          <span>مطالعه معماری اثر</span>
                          <ArrowUpLeft className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                    <div className="lg:col-span-3 order-2 lg:order-1 flex flex-col justify-between border-t border-[#1E293B] pt-5 space-y-6">
                      <div>
                        <span className="block text-[11px] font-mono-code uppercase tracking-widest text-[#94A3B8] mb-1">
                          دستاورد کلیدی
                        </span>
                        <p className="font-display-farsi text-3xl text-[#D4AF6A]">
                          {project.impactMetrics[0]?.value}
                        </p>
                        <p className="text-xs text-[#94A3B8] mt-1">
                          {project.impactMetrics[0]?.label}
                        </p>
                      </div>
                      <div className="border-t border-[#1E293B] pt-4">
                        <p className="text-xs text-[#94A3B8] leading-relaxed">
                          {project.role}
                        </p>
                        <p className="font-mono-code text-[11px] text-[#64748B] mt-2">
                          {project.techStack.slice(0, 3).join(' · ')}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF6A] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                        >
                          <span>مطالعه معماری اثر</span>
                          <ArrowUpLeft className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="lg:col-span-9 order-1 lg:order-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        data-cursor="مشاهده"
                        aria-label={`مشاهده جزئیات پروژه ${shortTitle}`}
                        style={{
                          transform: `scale(${frameScale.toFixed(3)})`,
                        }}
                        className="relative block w-full aspect-[16/10] overflow-hidden bg-[#111827] border border-[#1E293B] cursor-pointer focus:outline-none transition-transform duration-300 ease-out"
                      >
                        <div
                          className="w-full h-[114%] -mt-[3%] will-change-transform transition-transform duration-300 ease-out"
                          style={{
                            transform: `translate3d(0, ${imgTranslateY}px, 0)`,
                          }}
                        >
                          <SafeImage
                            src={project.image}
                            alt={project.imageAlt}
                            className="w-full h-full object-cover object-center brightness-95 group-hover:scale-[1.03] group-hover:brightness-100 transition-all duration-700"
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-5 left-5 z-10 flex items-center gap-2 px-4 py-2 bg-[#0A0F1D]/90 backdrop-blur-md border border-[#D4AF6A]/45 text-xs font-semibold text-[#F8FAFC] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                        >
                          <span>مطالعه معماری اثر</span>
                          <ArrowUpLeft className="w-3.5 h-3.5 text-[#D4AF6A]" />
                        </div>
                      </button>
                    </div>
                  </div>
                )}

                {/* Bottom Caption Line */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
                  <div className="space-y-1.5 max-w-2xl">
                    <p className="text-sm sm:text-base text-[#CBD5E1] font-normal">
                      {project.tagline}
                    </p>
                    {layoutVariant === 0 && project.impactMetrics[1] && (
                      <p className="text-xs text-[#94A3B8] flex items-center gap-2">
                        <span aria-hidden="true" className="text-[#D4AF6A]">·</span>
                        <span className="font-mono-code text-[#F8FAFC] font-semibold">
                          {project.impactMetrics[1].value}
                        </span>
                        <span>{project.impactMetrics[1].label}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="font-mono-code text-xs text-[#94A3B8]">
                      {project.techStack.slice(0, 3).join(' / ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`بررسی جزئیات پروژه ${project.title}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#D4AF6A] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                    >
                      <span>جزئیات</span>
                      <ArrowUpLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
