import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownLeft } from 'lucide-react';
import { PERSONA } from '../data/portfolioData';
import { formatKabulTime } from '../utils/portfolioLogic';
import { SafeImage } from './SafeImage';

export const HeroSection: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [kabulTime, setKabulTime] = useState<string>(() => formatKabulTime(new Date()));
  const [entered, setEntered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const enterTimer = window.setTimeout(() => setEntered(true), 60);
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const clockInterval = window.setInterval(() => {
      setKabulTime(formatKabulTime(new Date()));
    }, 30000);

    return () => {
      window.clearTimeout(enterTimer);
      window.removeEventListener('scroll', onScroll);
      window.clearInterval(clockInterval);
    };
  }, []);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    heroRef.current.style.setProperty('--spot-x', `${xPct.toFixed(1)}%`);
    heroRef.current.style.setProperty('--spot-y', `${yPct.toFixed(1)}%`);
  };

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((normY * -5).toFixed(2)),
      y: Number((normX * 5).toFixed(2)),
    });
  };

  const resetPortraitTilt = () => setTilt({ x: 0, y: 0 });

  const progress = Math.min(1, scrollY / 700);
  const titleOffset = scrollY * -0.18;
  const imageOffset = scrollY * 0.1;
  const imageScale = 1 + progress * 0.05;
  const heroOpacity = Math.max(0.12, 1 - progress * 0.88);

  return (
    <section
      id="top"
      ref={heroRef}
      onPointerMove={handleHeroPointerMove}
      style={
        {
          '--spot-x': '75%',
          '--spot-y': '30%',
        } as React.CSSProperties
      }
      className="relative min-h-[94vh] flex flex-col justify-between pt-28 pb-12 sm:pt-36 sm:pb-16 overflow-hidden border-b border-[#E2E6EE]"
    >
      {/* Subtle Champagne Gold & Royal Sapphire Executive Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(640px circle at var(--spot-x) var(--spot-y), rgba(197, 160, 89, 0.10), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-12 lg:px-20 flex-1 flex flex-col justify-between">
        {/* Top Metadata Line with Architectural Registration Marks */}
        <div className="relative flex items-center justify-between text-xs sm:text-sm font-medium text-[#475569] border-b border-[#E2E6EE] pb-5">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 bg-[#9A7432]" aria-hidden="true" />
            <span className="font-semibold tracking-wide text-[#0A0F1D]">مهندس ارشد نرم‌افزار و معمار سیستم‌ها</span>
          </div>
          <span className="text-xs text-[#475569] font-semibold">
            کابل · <span className="font-mono-code">{kabulTime}</span>
          </span>
          {/* Architectural registration crosshairs */}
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
        </div>

        {/* Center Monumental Statement + Editorial Portrait */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end my-auto py-12 sm:py-16 will-change-transform"
          style={{
            opacity: heroOpacity,
          }}
        >
          {/* Monumental Display Typography */}
          <div
            className="lg:col-span-8 space-y-4 sm:space-y-6 will-change-transform"
            style={{
              transform: `translate3d(0, ${titleOffset}px, 0)`,
            }}
          >
            <div className="overflow-hidden pb-1">
              <h1
                className={`font-display-farsi text-[clamp(3.2rem,8.4vw,7.8rem)] leading-[0.98] tracking-tight text-[#0A0F1D] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  entered ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                }`}
              >
                معماریِ وب،
              </h1>
            </div>
            <div className="overflow-hidden pb-2">
              <p
                className={`font-display-farsi text-[clamp(3.2rem,8.4vw,7.8rem)] leading-[0.98] tracking-tight text-[#9A7432] transition-all duration-1000 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  entered ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                }`}
              >
                در نهایتِ سادگی.
              </p>
            </div>
          </div>

          {/* Editorial Portrait with Curtain Reveal, 3D Optical Tilt & Corner Coordinate Etching */}
          <div
            className="lg:col-span-4 flex justify-start lg:justify-end will-change-transform"
            style={{
              transform: `translate3d(0, ${imageOffset}px, 0)`,
            }}
          >
            <div
              onPointerMove={handlePortraitMove}
              onPointerLeave={resetPortraitTilt}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition:
                  tilt.x === 0 && tilt.y === 0
                    ? 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'transform 0.12s ease-out',
              }}
              className="relative w-full max-w-[300px] sm:max-w-[340px] aspect-[4/5] overflow-hidden bg-[#0A0F1D] border border-[#0A0F1D]/15 shadow-[0_24px_60px_-15px_rgba(10,15,29,0.18)] group"
            >
              {/* Sovereign Midnight Curtain Shutter */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 z-20 bg-[#0A0F1D] origin-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  entered ? 'scale-y-0' : 'scale-y-100'
                }`}
              />
              <div
                className="w-full h-full transition-transform duration-300 ease-out"
                style={{
                  transform: `scale(${imageScale})`,
                }}
              >
                <SafeImage
                  src={PERSONA.portrait}
                  alt={PERSONA.portraitAlt}
                  className="w-full h-full object-cover object-center grayscale contrast-115 group-hover:grayscale-0 transition-all duration-700"
                  loading="eager"
                />
              </div>

              {/* Subtle Museum Plate Coordinate Etching */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 inset-x-3 z-10 flex items-center justify-between px-2.5 py-1.5 bg-[#0A0F1D]/85 backdrop-blur-md border border-[#D4AF6A]/35 text-[10px] font-mono-code text-[#F8FAFC] tracking-widest uppercase"
              >
                <span className="text-[#D4AF6A]">FIG. 01</span>
                <span>34.55° N · 69.20° E</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Bar with Registration Marks */}
        <div className="relative flex items-center justify-between pt-6 border-t border-[#E2E6EE] text-xs sm:text-sm text-[#475569]">
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute -top-[7px] right-0 text-[10px] font-mono-code text-[#9A7432] select-none leading-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute -top-[7px] left-0 text-[10px] font-mono-code text-[#9A7432] select-none leading-none"
          >
            +
          </span>
          <p className="max-w-md font-medium text-[#0A0F1D]">
            طراحی و مهندسی سیستم‌های وبِ در تراز جهانی؛ سریع، امن و ماندگار.
          </p>
          <a
            href="#statement"
            className="inline-flex items-center gap-2 text-[#0A0F1D] hover:text-[#9A7432] transition-colors font-semibold"
          >
            <span>اسکرول</span>
            <ArrowDownLeft className="w-4 h-4 text-[#9A7432]" />
          </a>
        </div>
      </div>
    </section>
  );
};
