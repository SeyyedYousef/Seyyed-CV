import React, { useEffect, useState } from 'react';

interface TopBarProps {
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenResume,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [onDarkSurface, setOnDarkSurface] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 32);

          const sections = ['contact', 'about', 'projects', 'statement'];
          let current = 'top';
          for (const id of sections) {
            const el = document.getElementById(id);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= 240) {
                current = id;
                break;
              }
            }
          }
          setActiveSection(current);

          // Check if header overlaps dark sections (#projects or #contact)
          const projectsEl = document.getElementById('projects');
          const contactEl = document.getElementById('contact');
          let dark = false;
          if (projectsEl) {
            const r = projectsEl.getBoundingClientRect();
            if (r.top <= 64 && r.bottom >= 64) dark = true;
          }
          if (contactEl) {
            const r = contactEl.getBoundingClientRect();
            if (r.top <= 64 && r.bottom >= 64) dark = true;
          }
          setOnDarkSurface(dark);

          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'projects', label: 'کارها', href: '#projects' },
    { id: 'about', label: 'درباره', href: '#about' },
    { id: 'contact', label: 'تماس', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 no-print ${
        onDarkSurface
          ? 'bg-[#0A0F1D]/92 backdrop-blur-md border-b border-[#1E293B] py-4'
          : scrolled
            ? 'bg-[#F8F9FB]/92 backdrop-blur-md border-b border-[#E2E6EE] py-4'
            : 'bg-transparent py-7'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 flex items-center justify-between">
        {/* Brand Monogram & Wordmark */}
        <a
          href="#top"
          className={`flex items-center gap-3 text-base sm:text-lg font-bold tracking-tight transition-colors duration-300 ${
            onDarkSurface
              ? 'text-[#F8FAFC] hover:text-[#D4AF6A]'
              : 'text-[#0A0F1D] hover:text-[#9A7432]'
          }`}
        >
          <span
            className={`w-2 h-2 rotate-45 transition-colors duration-300 ${
              onDarkSurface ? 'bg-[#D4AF6A]' : 'bg-[#9A7432]'
            }`}
            aria-hidden="true"
          />
          <span>فرهاد صدیقی</span>
        </a>

        {/* Minimal Navigation Links */}
        <nav aria-label="ناوبری اصلی" className="hidden md:flex items-center gap-12">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-sm font-semibold transition-colors duration-300 ${
                  onDarkSurface
                    ? isActive
                      ? 'text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    : isActive
                      ? 'text-[#0A0F1D]'
                      : 'text-[#475569] hover:text-[#0A0F1D]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 inset-x-0 h-[1.5px] transition-transform duration-300 origin-right ${
                    onDarkSurface ? 'bg-[#D4AF6A]' : 'bg-[#9A7432]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions: Formal Executive CV Trigger */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={onOpenResume}
            aria-label="مشاهده خلص سوانح (CV)"
            className={`group inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold px-4 py-2 border transition-all duration-300 cursor-pointer ${
              onDarkSurface
                ? 'border-[#D4AF6A]/60 text-[#F8FAFC] hover:bg-[#D4AF6A] hover:text-[#0A0F1D] hover:border-[#D4AF6A]'
                : 'border-[#0A0F1D] text-[#0A0F1D] hover:bg-[#0A0F1D] hover:text-[#F8FAFC]'
            }`}
          >
            <span>خلص سوانح</span>
            <span
              className={`font-mono-code text-[11px] font-semibold tracking-wider transition-colors ${
                onDarkSurface
                  ? 'text-[#D4AF6A] group-hover:text-[#0A0F1D]'
                  : 'text-[#9A7432] group-hover:text-[#D4AF6A]'
              }`}
            >
              CV
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
