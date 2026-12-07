import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const DARI_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function toDariNumber(n: number): string {
  return String(Math.round(n))
    .split('')
    .map((ch) => DARI_DIGITS[Number(ch)] ?? ch)
    .join('');
}

export const ScrollProgressOrb: React.FC = () => {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          const raw = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
          setPercent(Math.max(0, Math.min(100, raw)));
          setVisible(scrollTop > 180);

          const probeY = window.innerHeight - 48;
          const projectsEl = document.getElementById('projects');
          const contactEl = document.getElementById('contact');
          let dark = false;
          if (projectsEl) {
            const r = projectsEl.getBoundingClientRect();
            if (r.top <= probeY && r.bottom >= probeY) dark = true;
          }
          if (contactEl) {
            const r = contactEl.getBoundingClientRect();
            if (r.top <= probeY && r.bottom >= probeY) dark = true;
          }
          setOnDark(dark);

          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="بازگشت به بالای صفحه"
      className={`fixed bottom-6 left-6 z-30 group flex items-center justify-center w-12 h-12 rounded-full backdrop-blur-md transition-all duration-500 cursor-pointer no-print ${
        onDark
          ? 'bg-[#0A0F1D]/90 border border-[#1E293B] hover:border-[#D4AF6A]'
          : 'bg-[#FFFFFF]/90 border border-[#E2E6EE] hover:border-[#9A7432] shadow-sm'
      } ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg className="w-11 h-11 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke={onDark ? '#1E293B' : '#E2E6EE'}
          strokeWidth="1.5"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke={onDark ? '#D4AF6A' : '#9A7432'}
          strokeWidth="1.75"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`absolute inset-0 flex items-center justify-center text-[10px] font-mono-code font-bold group-hover:opacity-0 transition-opacity ${
          onDark ? 'text-[#F8FAFC]' : 'text-[#0A0F1D]'
        }`}
      >
        {toDariNumber(percent)}٪
      </span>
      <ArrowUp
        className={`absolute w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${
          onDark ? 'text-[#D4AF6A]' : 'text-[#9A7432]'
        }`}
      />
    </button>
  );
};
