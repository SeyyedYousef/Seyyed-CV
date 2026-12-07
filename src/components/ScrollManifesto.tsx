import React, { useEffect, useRef, useState } from 'react';

const LINES = [
  'کمتر می‌سازم.',
  'دقیق‌تر می‌سازم.',
  'ماندگارتر.',
];

export const ScrollManifesto: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const vh = window.innerHeight;
            const raw = (vh * 0.85 - rect.top) / (vh * 0.85 + rect.height * 0.45);
            setProgress(Math.max(0, Math.min(1, raw)));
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
      id="statement"
      ref={containerRef}
      aria-label="فلسفه کاری"
      className="py-28 sm:py-44 border-b border-[#E2E6EE] bg-[#FFFFFF]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-xs text-[#9A7432] font-bold tracking-normal">
              <span className="font-mono-code">۰۱</span> / فلسفه
            </span>
            {/* Scroll-drawn horizontal hairline rule */}
            <div className="w-24 h-[1px] bg-[#E2E6EE] overflow-hidden" aria-hidden="true">
              <div
                className="h-full bg-[#9A7432] origin-right transition-transform duration-150 ease-out"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>

          <div className="lg:col-span-9 relative pr-6 sm:pr-10">
            {/* Vertical Scroll-Fill Mercury Line */}
            <div
              aria-hidden="true"
              className="absolute right-0 top-2 bottom-2 w-[2px] bg-[#E2E6EE] overflow-hidden"
            >
              <div
                className="w-full h-full bg-[#9A7432] origin-top transition-transform duration-150 ease-out"
                style={{ transform: `scaleY(${progress})` }}
              />
            </div>

            <p className="font-display-farsi text-[clamp(2.5rem,6.4vw,5.6rem)] leading-[1.08] tracking-tight flex flex-col gap-3 sm:gap-5">
              {LINES.map((line, index) => {
                const threshold = index / LINES.length;
                const active = progress >= threshold;
                const isLast = index === LINES.length - 1;
                const indexDigits = ['۰۱', '۰۲', '۰۳'][index];
                return (
                  <span
                    key={line}
                    className={`flex items-baseline justify-between gap-4 transition-all duration-500 ${
                      active
                        ? isLast
                          ? 'text-[#9A7432] opacity-100 translate-x-0'
                          : 'text-[#0A0F1D] opacity-100 translate-x-0'
                        : 'text-[#0A0F1D] opacity-15 translate-x-2'
                    }`}
                  >
                    <span>{line}</span>
                    <span
                      aria-hidden="true"
                      className={`text-xs sm:text-sm font-mono-code tracking-widest transition-opacity duration-500 ${
                        active ? 'opacity-65 text-[#9A7432]' : 'opacity-0'
                      }`}
                    >
                      {indexDigits}
                    </span>
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
