import React, { useEffect, useState } from 'react';

interface ChapterItem {
  id: string;
  num: string;
  label: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: 'top', num: '۰۰', label: 'سرآغاز' },
  { id: 'statement', num: '۰۱', label: 'فلسفه' },
  { id: 'projects', num: '۰۲', label: 'آثار' },
  { id: 'about', num: '۰۳', label: 'مسیر' },
  { id: 'contact', num: '۰۴', label: 'تماس' },
];

export const ChapterRail: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('top');
  const [onDark, setOnDark] = useState<boolean>(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const vh = window.innerHeight || 800;
          const midY = vh * 0.45;

          let current = 'top';
          for (const ch of CHAPTERS) {
            const el = document.getElementById(ch.id);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= midY) {
                current = ch.id;
              }
            }
          }
          setActiveId(current);
          setOnDark(current === 'projects' || current === 'contact');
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
    <aside
      aria-label="فهرست فصل‌های صفحه"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-4 no-print pointer-events-auto"
    >
      {CHAPTERS.map((ch) => {
        const isActive = activeId === ch.id;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            aria-label={`رفتن به بخش ${ch.label}`}
            className="group flex items-center gap-2.5 py-0.5 text-right focus:outline-none"
          >
            <span
              className={`text-[11px] tracking-normal transition-all duration-300 ${
                isActive
                  ? onDark
                    ? 'text-[#D4AF6A] font-bold opacity-100 translate-x-0'
                    : 'text-[#9A7432] font-bold opacity-100 translate-x-0'
                  : onDark
                    ? 'text-[#F8FAFC]/35 opacity-0 group-hover:opacity-90 translate-x-1 group-hover:translate-x-0'
                    : 'text-[#0A0F1D]/40 opacity-0 group-hover:opacity-90 translate-x-1 group-hover:translate-x-0'
              }`}
            >
              <span className="font-mono-code">{ch.num}</span> · {ch.label}
            </span>
            <span
              className={`block transition-all duration-300 ${
                isActive
                  ? onDark
                    ? 'w-5 h-[2px] bg-[#D4AF6A]'
                    : 'w-5 h-[2px] bg-[#9A7432]'
                  : onDark
                    ? 'w-2 h-[1px] bg-[#F8FAFC]/30 group-hover:w-3.5 group-hover:bg-[#F8FAFC]/70'
                    : 'w-2 h-[1px] bg-[#0A0F1D]/25 group-hover:w-3.5 group-hover:bg-[#0A0F1D]/70'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
};
