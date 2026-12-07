import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpLeft } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

interface MinimalAboutSectionProps {
  onOpenResume: () => void;
}

const STATS = [
  { id: 'years', index: '۰۱', value: '+۰۷', label: 'سال مهندسی وب و معماری سیستم‌ها' },
  { id: 'users', index: '۰۲', value: '+۴۸ هزار', label: 'کاربر فعال ماهانه روی پلتفرم‌های تولیدی' },
  { id: 'quality', index: '۰۳', value: '۹۹٪', label: 'امتیاز سرعت و دقت در استانداردهای وب' },
];

const CRAFT_ROW_PRIMARY = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'PostgreSQL',
  'UI · UX',
];

const CRAFT_ROW_SECONDARY = [
  'معماری وب',
  'سرعت زیر یک ثانیه',
  'دیزاین سیستم',
  'تجربه کاربری',
  'مقیاس‌پذیری',
  'پایداری آفلاین',
];

export const MinimalAboutSection: React.FC<MinimalAboutSectionProps> = ({ onOpenResume }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [stripShift, setStripShift] = useState(0);
  const [sectionProgress, setSectionProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const vh = window.innerHeight || 800;
            setStripShift((vh - rect.top) * 0.08);
            const raw = (vh * 0.85 - rect.top) / (vh * 0.7);
            setSectionProgress(Math.max(0, Math.min(1, raw)));
          }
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
      id="about"
      ref={sectionRef}
      aria-label="درباره و مسیر کاری"
      className="py-28 sm:py-44 border-b border-[#E2E6EE] overflow-hidden bg-[#F8F9FB]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        {/* Big Minimal Numbers with Scroll-Drawn Hairline Sweeps */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 pb-24 border-b border-[#E2E6EE]">
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute -bottom-[7px] right-0 text-[10px] font-mono-code text-[#9A7432] select-none leading-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute -bottom-[7px] left-0 text-[10px] font-mono-code text-[#9A7432] select-none leading-none"
          >
            +
          </span>

          {STATS.map((stat, idx) => (
            <div key={stat.id} className="pt-6 flex flex-col justify-between relative">
              {/* Animated Top Hairline Rule */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[1.5px] bg-[#E2E6EE] overflow-hidden"
              >
                <div
                  className="h-full bg-[#0A0F1D] origin-right transition-transform duration-500 ease-out"
                  style={{
                    transform: `scaleX(${Math.max(0.15, Math.min(1, sectionProgress * 1.2 - idx * 0.15))})`,
                  }}
                />
              </div>

              <div className="flex items-baseline justify-between">
                <span className="font-mono-code text-xs text-[#9A7432] font-semibold">
                  {stat.index}
                </span>
                <span className="font-display-farsi text-[clamp(3.2rem,6vw,5.4rem)] leading-none text-[#0A0F1D]">
                  {stat.value}
                </span>
              </div>
              <span className="mt-4 text-sm sm:text-base text-[#475569] font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Dual-Row Opposing-Velocity Kinetic Craft Strip */}
      <div
        aria-hidden="true"
        className="py-12 sm:py-16 border-b border-[#E2E6EE] select-none overflow-hidden space-y-4 bg-[#FFFFFF]"
      >
        <div
          className="flex items-center gap-10 whitespace-nowrap will-change-transform"
          style={{
            transform: `translate3d(${stripShift}px, 0, 0)`,
          }}
        >
          {[...CRAFT_ROW_PRIMARY, ...CRAFT_ROW_PRIMARY].map((item, idx) => (
            <div key={`p-${idx}`} className="flex items-center gap-10">
              <span className="font-mono-code text-[clamp(1.6rem,3.6vw,3.1rem)] font-light tracking-tight text-[#0A0F1D]/85">
                {item}
              </span>
              <span className="text-[#9A7432] text-xl font-mono-code">/</span>
            </div>
          ))}
        </div>

        <div
          className="flex items-center gap-10 whitespace-nowrap will-change-transform"
          style={{
            transform: `translate3d(${-stripShift * 0.85}px, 0, 0)`,
          }}
        >
          {[...CRAFT_ROW_SECONDARY, ...CRAFT_ROW_SECONDARY].map((item, idx) => (
            <div key={`s-${idx}`} className="flex items-center gap-10">
              <span className="font-display-farsi text-[clamp(1.4rem,2.8vw,2.4rem)] text-[#475569]/75">
                {item}
              </span>
              <span className="text-[#9A7432] text-sm font-mono-code">✦</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        {/* Experience Timeline with Interactive Hover-Reveal Impact Summary */}
        <div className="pt-20 sm:pt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <span className="block text-xs text-[#9A7432] font-bold tracking-normal">
              <span className="font-mono-code">۰۳</span> / سوابق حرفه‌ای
            </span>
            <h2 className="font-display-farsi text-[clamp(2rem,4vw,3.4rem)] leading-none text-[#0A0F1D]">
              مسیر کاری
            </h2>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A0F1D] border border-[#0A0F1D] px-5 py-2.5 hover:bg-[#0A0F1D] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <span>مشاهده کامل خلص سوانح (CV)</span>
              <ArrowUpLeft className="w-4 h-4 text-[#9A7432]" />
            </button>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2E6EE] border-t border-b border-[#E2E6EE] bg-[#FFFFFF]">
            {EXPERIENCES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={onOpenResume}
                data-cursor="سوانح"
                className="group w-full text-right py-7 px-5 -mx-5 hover:bg-[#F1F4F9] transition-colors flex flex-col gap-3 cursor-pointer"
              >
                <div className="w-full flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                    <span className="font-mono-code text-xs text-[#9A7432] font-semibold w-28 shrink-0">
                      {item.period}
                    </span>
                    <span className="text-lg sm:text-xl font-bold text-[#0A0F1D] group-hover:text-[#9A7432] transition-colors">
                      {item.company}
                    </span>
                  </div>
                  <span className="text-sm text-[#475569] font-medium">
                    {item.role}
                  </span>
                </div>

                {/* Tactile Micro-Detail Line */}
                <div className="sm:pr-34 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#475569] opacity-85 group-hover:opacity-100 transition-opacity">
                  <p className="leading-relaxed">
                    — {item.achievements[0]}
                  </p>
                  <span className="font-mono-code text-[11px] text-[#9A7432] shrink-0">
                    {item.technologies.join(' · ')}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
