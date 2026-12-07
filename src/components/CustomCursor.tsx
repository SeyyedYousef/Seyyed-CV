import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;
    setEnabled(true);

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const updatePosition = () => {
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(updatePosition);
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const el = (e.target as HTMLElement | null)?.closest?.('[data-cursor]');
      const attr = el?.getAttribute('data-cursor') || null;
      setLabel(attr);
    };

    const onScroll = () => {
      setLabel((prev) => (prev !== null ? null : prev));
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = window.requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 no-print"
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-300 ${
          label
            ? 'w-16 h-16 bg-[#0A0F1D] text-[#D4AF6A] border border-[#D4AF6A]/60 shadow-xl scale-100'
            : 'w-2.5 h-2.5 bg-[#9A7432]/75 scale-100'
        }`}
      >
        {label && (
          <span className="text-[11px] font-bold tracking-tight select-none">
            {label}
          </span>
        )}
      </div>
    </div>
  );
};
