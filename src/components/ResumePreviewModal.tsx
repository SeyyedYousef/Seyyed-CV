import React, { useEffect, useState } from 'react';
import {
  X,
  Printer,
  Copy,
  Check,
  ArrowUpLeft,
  ShieldCheck,
  Globe,
} from 'lucide-react';
import { EXPERIENCES, PROJECTS } from '../data/portfolioData';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CvLang = 'fa' | 'en';

const EN_EXPERIENCE = [
  {
    id: 'exp-pamir',
    period: '2023 — Present',
    hijriPeriod: '۱۴۰۲ — اکنون',
    role: 'Principal Frontend Architect & Senior Software Engineer',
    organization: 'Pamir Financial Group (PamirPay)',
    location: 'Kabul, Afghanistan (Hybrid)',
    highlights: [
      'Engineered an offline-first encrypted transaction queue, reducing payment failure rates by 62% across unstable 3G/2G networks in 34 provinces.',
      'Designed and governed an internal RTL/LTR multi-script design system used across 4 financial products, accelerating UI delivery by 40%.',
      'Reduced Time-to-Interactive (TTI) from 4.8s to 1.2s on low-end mobile devices through code-splitting and deterministic state caching.',
    ],
    technologies: ['TypeScript', 'React 19', 'Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'exp-rahgosha',
    period: '2021 — 2023',
    hijriPeriod: '۱۴۰۰ — ۱۴۰۲',
    role: 'Lead Full-Stack Systems Engineer',
    organization: 'Rahgosha National Logistics Network',
    location: 'Kabul, Afghanistan',
    highlights: [
      'Architected a real-time WebSocket fleet telemetry engine tracking 210+ commercial freight vehicles simultaneously without frame drops.',
      'Automated customs & transit dispatch workflows, saving operations teams 18 hours of manual reconciliation per week.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL'],
  },
  {
    id: 'exp-independent',
    period: '2019 — 2021',
    hijriPeriod: '۱۳۹۸ — ۱۴۰۰',
    role: 'Independent Web Systems Architect & UI/UX Engineer',
    organization: 'Educational, Cultural & Enterprise Institutions',
    location: 'Kabul & Herat, Afghanistan',
    highlights: [
      'Delivered 10+ production web platforms for educational, archival, and commercial organizations with 99/100 Lighthouse performance.',
      'Standardized Dari/Pashto RTL typographic hierarchies and high-contrast accessibility across all client platforms.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Design Systems'],
  },
];

const EN_PROJECTS = [
  {
    num: '01',
    title: 'PamirPay — Digital Wallet & Payment Core',
    category: 'FinTech · 2025',
    metric: '-62% Failure Rate',
    summary: 'Resilient financial transfers & merchant settlement built for low-bandwidth networks.',
    stack: 'TypeScript · React · Node.js',
  },
  {
    num: '02',
    title: 'Bam-e-Danesh — Low-Bandwidth Live Classroom',
    category: 'EdTech · 2025',
    metric: '-55% Data Usage',
    summary: 'Interactive live classes, synchronized notes, and assessments for 19,000+ students.',
    stack: 'Next.js · TypeScript · WebRTC',
  },
  {
    num: '03',
    title: 'Rahgosha — Fleet & Freight Telemetry System',
    category: 'Logistics · 2024',
    metric: '18 hrs/wk Saved',
    summary: 'Real-time transit routing and predictive ETA engine across major national highways.',
    stack: 'React · Node.js · PostgreSQL',
  },
  {
    num: '04',
    title: 'Kabul Archive — Digital Architectural Museum',
    category: 'Cultural Web · 2024',
    metric: '99/100 Speed Score',
    summary: 'Interactive visual monograph preserving contemporary and historic Afghan architecture.',
    stack: 'Next.js · TypeScript · Tailwind',
  },
];

const HIJRI_TO_GREGORIAN: Record<string, string> = {
  'exp-pamir': '2023 — Present',
  'exp-rahgosha': '2021 — 2023',
  'exp-freelance': '2019 — 2021',
};

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({ isOpen, onClose }) => {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [lang, setLang] = useState<CvLang>('fa');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isFa = lang === 'fa';

  const handleCopyResumeText = async () => {
    const summaryText = isFa
      ? `فرهاد صدیقی — مهندس ارشد نرم‌افزار و معمار سیستم‌های وب (کابل، افغانستان)
سابقه: +۷ سال تجربه تخصصی | +۴۸ هزار کاربر فعال ماهانه | ۹۹.۴٪ پایداری سرویس‌ها
تحصیلات: لیسانس مهندسی کمپیوتر (نرم‌افزار) — پوهنتون پولی‌تخنیک کابل (۱۳۹۴–۱۳۹۸)
مهارت‌ها: TypeScript, React, Next.js, Node.js, PostgreSQL, WebSockets, Offline-First PWA, Design Systems
تماس: farhad.sediqi@kabuldev.af | +93 70 482 9104 | github.com/farhadsediqi`
      : `FARHAD SEDIQI — Principal Frontend Architect & Senior Systems Engineer (Kabul, Afghanistan)
Track Record: 7+ Years Engineering | 48,000+ Monthly Active Users | 99.4% Production Uptime
Education: B.Sc. in Computer Software Engineering — Kabul Polytechnic University (2015–2019, First-Class Honors)
Core Stack: TypeScript, React, Next.js, Node.js, PostgreSQL, WebSockets, Offline-First PWA, Design Systems
Contact: farhad.sediqi@kabuldev.af | +93 70 482 9104 | github.com/farhadsediqi`;

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#0A0F1D]/92 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      {/* Top Floating Control Bar (Hidden on Print) */}
      <div
        className="sticky top-0 z-30 w-full bg-[#0A0F1D]/95 backdrop-blur-md border-b border-[#1E293B] no-print"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* Document Status & Serial */}
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rotate-45 bg-[#D4AF6A]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold text-[#F8FAFC] tracking-normal">
              {isFa
                ? 'لوح سوانح تخصصی و کارنامه مهندسی (نسخه رسمی A4)'
                : 'EXECUTIVE ARCHITECTURAL DOSSIER & CV (A4 EDITION)'}
            </span>
            <span className="hidden md:inline-block font-mono-code text-[11px] text-[#94A3B8] border-r border-[#1E293B] pr-3 mr-1">
              AF-KBL-1405 / 2026
            </span>
          </div>

          {/* Interactive Controls: Bilingual Switch (Dari ↔ International English), Copy, Print, Close */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Bilingual Switcher */}
            <div
              role="group"
              aria-label="تغییر زبان خلص سوانح"
              className="inline-flex items-center border border-[#1E293B] bg-[#111827] p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang('fa')}
                className={`px-2.5 py-1 text-[11px] font-bold tracking-normal transition-colors cursor-pointer ${
                  isFa
                    ? 'bg-[#D4AF6A] text-[#0A0F1D]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                دری (افغانستان)
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-[11px] font-mono-code font-semibold transition-colors cursor-pointer ${
                  !isFa
                    ? 'bg-[#D4AF6A] text-[#0A0F1D]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                English (INTL)
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyResumeText}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F8FAFC] border border-[#1E293B] hover:border-[#D4AF6A] transition-colors cursor-pointer"
            >
              {copiedSummary ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span>{isFa ? 'کاپی شد' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span className="hidden sm:inline">
                    {isFa ? 'کاپی خلاصه' : 'Copy Brief'}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold bg-[#D4AF6A] text-[#0A0F1D] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isFa ? 'چاپ / ذخیره PDF' : 'Print / Save PDF'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="بستن پیش‌نمایش خلص سوانح"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <span>{isFa ? 'بستن' : 'Close'}</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Authentic A4 Sovereign Architectural Monograph Sheet */}
      <div className="flex-1 py-8 sm:py-12 px-3 sm:px-8 flex justify-center">
        <article
          dir={isFa ? 'rtl' : 'ltr'}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[920px] bg-[#FFFFFF] text-[#0A0F1D] border border-[#E2E6EE] shadow-[0_35px_90px_-20px_rgba(0,0,0,0.75)] p-7 sm:p-14 md:p-16 my-auto print:shadow-none print:border-none print:p-0"
        >
          {/* Top Sovereign Gold Accent Bar */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-l from-[#0A0F1D] via-[#9A7432] to-[#0A0F1D]"
          />

          {/* Swiss Corner Registration Marks (+) */}
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute top-5 right-5 font-mono-code text-xs text-[#9A7432] select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute top-5 left-5 font-mono-code text-xs text-[#9A7432] select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute bottom-5 right-5 font-mono-code text-xs text-[#9A7432] select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block absolute bottom-5 left-5 font-mono-code text-xs text-[#9A7432] select-none"
          >
            +
          </span>

          {/* Top Archival Classification Strip (Connected ligatures for Dari, tracked mono for Latin) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-[#E2E6EE] text-[11px] text-[#475569]">
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#9A7432]" />
              {isFa ? (
                <span className="font-semibold tracking-normal">
                  <span className="font-mono-code tracking-widest">CURRICULUM VITAE</span> · استاندارد رسمی ملی افغانستان و بین‌الملل
                </span>
              ) : (
                <span className="font-mono-code text-[10px] uppercase tracking-[0.18em]">
                  CURRICULUM VITAE · AFGHANISTAN & INTERNATIONAL EXECUTIVE STANDARD
                </span>
              )}
            </div>
            <div className="flex items-center gap-4 font-mono-code text-[10px] tracking-widest uppercase">
              <span>DOC REF: AF-KBL-FS-1405</span>
              <span className="text-[#9A7432] font-bold">REV: 1405 / 2026</span>
            </div>
          </div>

          {/* Monograph Masthead Header */}
          <header className="pb-9 border-b-2 border-[#0A0F1D] grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-7 space-y-3">
              <div
                className={`inline-flex items-center gap-2.5 text-xs text-[#9A7432] font-bold ${
                  isFa ? 'tracking-normal' : 'font-mono-code text-[11px] uppercase tracking-widest'
                }`}
              >
                <span className="w-2 h-2 bg-[#9A7432]" />
                <span>
                  {isFa
                    ? 'مهندس ارشد نرم‌افزار و معمار سیستم‌های وب'
                    : 'PRINCIPAL FRONTEND ARCHITECT & SYSTEMS ENGINEER'}
                </span>
              </div>

              <h1
                id="resume-modal-title"
                className="font-display-farsi text-4xl sm:text-5xl md:text-[3.4rem] text-[#0A0F1D] tracking-tight leading-none"
              >
                {isFa ? 'فرهاد صدیقی' : 'Farhad Sediqi'}
              </h1>

              <p className="text-xs sm:text-sm font-medium text-[#475569] leading-relaxed max-w-xl pt-1">
                {isFa
                  ? 'متخصص طراحی و معماری زیرساخت‌های وبِ مقیاس‌پذیر، سیستم‌های مالی پایدار در شبکه‌های ضعیف (Offline-First) و دیزاین‌سیستم‌های دوزبانه (RTL/LTR) با استاندارد جهانی.'
                  : 'Specializing in mission-critical web architecture, offline-first financial systems engineered for low-bandwidth networks, and multi-script (RTL/LTR) enterprise design systems.'}
              </p>
            </div>

            {/* Direct Contact Coordinates Table */}
            <div
              dir="ltr"
              className={`md:col-span-5 flex flex-col gap-1.5 text-xs font-mono-code text-[#0A0F1D] border-t md:border-t-0 border-[#E2E6EE] pt-4 md:pt-0 ${
                isFa ? 'md:border-r md:pr-6 text-left' : 'md:border-l md:pl-6 text-left'
              }`}
            >
              <div className="flex items-center justify-between gap-3 py-0.5 border-b border-[#E2E6EE]/70">
                <span className="text-[10px] text-[#475569] uppercase tracking-wider">LOC</span>
                <span className="font-sans font-semibold text-[#0A0F1D] tracking-normal">
                  {isFa ? 'کابل، افغانستان (GMT+4:30)' : 'Kabul, Afghanistan (GMT+4:30)'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 py-0.5 border-b border-[#E2E6EE]/70">
                <span className="text-[10px] text-[#475569] uppercase tracking-wider">MAIL</span>
                <a
                  href="mailto:farhad.sediqi@kabuldev.af"
                  className="text-[#9A7432] font-semibold hover:underline"
                >
                  farhad.sediqi@kabuldev.af
                </a>
              </div>
              <div className="flex items-center justify-between gap-3 py-0.5 border-b border-[#E2E6EE]/70">
                <span className="text-[10px] text-[#475569] uppercase tracking-wider">TEL</span>
                <span>+93 70 482 9104</span>
              </div>
              <div className="flex items-center justify-between gap-3 py-0.5">
                <span className="text-[10px] text-[#475569] uppercase tracking-wider">NET</span>
                <span>github.com/farhadsediqi · linkedin.com/in/farhad-sediqi-eng</span>
              </div>
            </div>
          </header>

          {/* Key Executive Impact Metrics (4-Column Tabular Hairline Strip) */}
          <section
            aria-label={isFa ? 'شاخص‌های کلیدی عملکرد' : 'Key Impact Metrics'}
            className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#E2E6EE] border-b border-[#0A0F1D]"
          >
            {[
              {
                num: isFa ? '۰۱' : '01',
                val: isFa ? '+۰۷ سال' : '7+ YRS',
                lbl: isFa ? 'سابقه مهندسی و معماری وب' : 'Production Systems Architecture',
              },
              {
                num: isFa ? '۰۲' : '02',
                val: isFa ? '+۴۸ هزار' : '48,000+',
                lbl: isFa ? 'کاربر فعال ماهانه در سراسر کشور' : 'Monthly Active Platform Users',
              },
              {
                num: isFa ? '۰۳' : '03',
                val: isFa ? '۹۹.۴٪' : '99.4%',
                lbl: isFa ? 'پایداری سرویس در انترنت ضعیف' : 'Service Uptime on 2G/3G Networks',
              },
              {
                num: isFa ? '۰۴' : '04',
                val: isFa ? '۹۹/۱۰۰' : '99/100',
                lbl: isFa ? 'امتیاز سرعت و کیفیت فنی وب' : 'Core Web Vitals Benchmark',
              },
            ].map((m) => (
              <div key={m.num} className="py-5 px-4 first:pr-0 last:pl-0">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="font-mono-code text-[10px] text-[#9A7432] font-bold">
                    {m.num}
                  </span>
                  <span className="font-display-farsi text-2xl sm:text-3xl text-[#0A0F1D]">
                    {m.val}
                  </span>
                </div>
                <div className="text-[11px] text-[#475569] font-medium leading-snug">
                  {m.lbl}
                </div>
              </div>
            ))}
          </section>

          {/* Main 12-Column Swiss Architectural Monograph Body */}
          <div className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Primary Column (8 Cols): Chronological Experience & National Systems Matrix */}
            <div className="lg:col-span-8 space-y-12">
              {/* Section 01: Executive Summary */}
              <section>
                <div className="flex items-baseline justify-between border-b border-[#0A0F1D] pb-2 mb-4">
                  <h2
                    className={`text-xs text-[#0A0F1D] font-extrabold ${
                      isFa ? 'tracking-normal' : 'font-mono-code uppercase tracking-[0.18em]'
                    }`}
                  >
                    {isFa ? '۰۱ / خلاصه اجرایی و فلسفه مهندسی' : '01 / EXECUTIVE PROFILE & THESIS'}
                  </h2>
                  <span className="font-mono-code text-[10px] text-[#9A7432]">SEC-01</span>
                </div>
                <p className="text-sm text-[#0A0F1D] leading-[1.9] text-justify font-normal">
                  {isFa
                    ? 'مهندس ارشد نرم‌افزار و معمار فرانت‌اند با بیش از ۷ سال تجربه عملی در طراحی، ساخت و مقیاس‌دهی پلتفرم‌های مالی (FinTech)، شبکه‌های ترانسپورتی و سیستم‌های آموزشی در افغانستان. تمرکز اصلی من بر ترکیب زیبایی‌شناسی مینیمال و مهندسی مقاوم است؛ به گونه‌ای که سامانه‌های حیاتی حتی روی شبکه‌های موبایل ناپایدار و دستگاه‌های ضعیف با سرعت زیر یک ثانیه و بدون خطا کار کنند.'
                    : 'Principal Frontend Architect and Senior Full-Stack Engineer with over 7 years of hands-on leadership designing and scaling financial (FinTech), national logistics, and educational platforms across Afghanistan. Focused on marrying Swiss editorial clarity with resilient distributed engineering—ensuring mission-critical applications deliver sub-second responsiveness even across congested mobile networks.'}
                </p>
              </section>

              {/* Section 02: Professional Experience Ledger */}
              <section>
                <div className="flex items-baseline justify-between border-b border-[#0A0F1D] pb-2 mb-6">
                  <h2
                    className={`text-xs text-[#0A0F1D] font-extrabold ${
                      isFa ? 'tracking-normal' : 'font-mono-code uppercase tracking-[0.18em]'
                    }`}
                  >
                    {isFa ? '۰۲ / کارنامه و سوابق حرفه‌ای' : '02 / PROFESSIONAL EXPERIENCE LEDGER'}
                  </h2>
                  <span className="text-[11px] font-bold text-[#9A7432] tracking-normal">
                    {isFa ? '۱۳۹۸ — ۱۴۰۵ (2019 — 2026)' : '2019 — PRESENT'}
                  </span>
                </div>

                <div className="divide-y divide-[#E2E6EE]">
                  {isFa
                    ? EXPERIENCES.map((exp, idx) => (
                        <div key={exp.id} className="py-6 first:pt-0 last:pb-0">
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 mb-3">
                            {/* Dual-Calendar Date Column */}
                            <div className="sm:col-span-3">
                              <div className="text-xs font-bold text-[#9A7432] tracking-normal">
                                {exp.period}
                              </div>
                              <div
                                dir="ltr"
                                className="font-mono-code text-[10px] text-[#475569] text-right"
                              >
                                {HIJRI_TO_GREGORIAN[exp.id] ?? '2020 — 2022'}
                              </div>
                            </div>

                            {/* Role & Organization Column */}
                            <div className="sm:col-span-9">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="text-base sm:text-lg font-extrabold text-[#0A0F1D]">
                                  {exp.role}
                                </h3>
                                <span className="text-xs text-[#475569] font-medium">
                                  {exp.location}
                                </span>
                              </div>
                              <div className="text-xs sm:text-sm font-bold text-[#9A7432] mt-0.5 mb-3">
                                {exp.company}
                              </div>

                              <ul className="space-y-2 text-xs sm:text-[13px] text-[#0A0F1D] leading-relaxed">
                                {exp.achievements.map((h, hIdx) => (
                                  <li key={h} className="flex items-start gap-2.5">
                                    <span className="font-mono-code text-[10px] text-[#9A7432] mt-1 shrink-0">
                                      ۰{idx + 1}.{hIdx + 1}
                                    </span>
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="mt-3 pt-2 border-t border-[#E2E6EE]/70 flex items-center gap-2 text-[11px] text-[#475569]">
                                <span className="text-[#0A0F1D] font-bold">معماری:</span>
                                <span className="font-mono-code">{exp.technologies.join(' · ')}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    : EN_EXPERIENCE.map((exp, idx) => (
                        <div key={exp.id} className="py-6 first:pt-0 last:pb-0">
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 mb-3">
                            <div className="sm:col-span-3">
                              <div className="font-mono-code text-xs font-bold text-[#9A7432]">
                                {exp.period}
                              </div>
                              <div className="text-[11px] text-[#475569] tracking-normal">
                                Solar Hijri: {exp.hijriPeriod}
                              </div>
                            </div>

                            <div className="sm:col-span-9">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="text-base sm:text-lg font-extrabold text-[#0A0F1D]">
                                  {exp.role}
                                </h3>
                                <span className="text-xs text-[#475569] font-medium">
                                  {exp.location}
                                </span>
                              </div>
                              <div className="text-xs sm:text-sm font-bold text-[#9A7432] mt-0.5 mb-3">
                                {exp.organization}
                              </div>

                              <ul className="space-y-2 text-xs sm:text-[13px] text-[#0A0F1D] leading-relaxed">
                                {exp.highlights.map((h, hIdx) => (
                                  <li key={h} className="flex items-start gap-2.5">
                                    <span className="font-mono-code text-[10px] text-[#9A7432] mt-1 shrink-0">
                                      0{idx + 1}.{hIdx + 1}
                                    </span>
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="mt-3 pt-2 border-t border-[#E2E6EE]/70 flex items-center gap-2 text-[11px] font-mono-code text-[#475569]">
                                <span className="text-[#0A0F1D] font-semibold">STACK:</span>
                                <span>{exp.technologies.join(' · ')}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                </div>
              </section>

              {/* Section 03: Selected National & Enterprise Systems Matrix */}
              <section>
                <div className="flex items-baseline justify-between border-b border-[#0A0F1D] pb-2 mb-5">
                  <h2
                    className={`text-xs text-[#0A0F1D] font-extrabold ${
                      isFa ? 'tracking-normal' : 'font-mono-code uppercase tracking-[0.18em]'
                    }`}
                  >
                    {isFa
                      ? '۰۳ / پروژه‌ها و سامانه‌های کلیدی در مقیاس ملی'
                      : '03 / SELECTED NATIONAL & PRODUCTION SYSTEMS'}
                  </h2>
                  <span className="font-mono-code text-[10px] text-[#9A7432]">SEC-03</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  {isFa
                    ? PROJECTS.map((proj, idx) => (
                        <div
                          key={proj.id}
                          className="border-t border-[#E2E6EE] pt-3.5 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-baseline justify-between gap-2 mb-1">
                              <span className="text-[11px] text-[#9A7432] font-bold tracking-normal">
                                ۰{idx + 1} · {proj.categoryLabel} ({proj.year})
                              </span>
                              <span className="text-xs font-extrabold text-[#0A0F1D]">
                                {proj.impactMetrics[0]?.value}
                              </span>
                            </div>
                            <h3 className="text-sm font-extrabold text-[#0A0F1D] mb-1">
                              {proj.title}
                            </h3>
                            <p className="text-xs text-[#475569] leading-relaxed mb-2.5">
                              {proj.tagline}
                            </p>
                          </div>
                          <div className="font-mono-code text-[10px] text-[#475569]">
                            {proj.techStack.slice(0, 4).join(' / ')}
                          </div>
                        </div>
                      ))
                    : EN_PROJECTS.map((proj) => (
                        <div
                          key={proj.num}
                          className="border-t border-[#E2E6EE] pt-3.5 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-baseline justify-between gap-2 mb-1">
                              <span className="font-mono-code text-[11px] text-[#9A7432] font-bold">
                                {proj.num} · {proj.category}
                              </span>
                              <span className="font-mono-code text-xs font-extrabold text-[#0A0F1D]">
                                {proj.metric}
                              </span>
                            </div>
                            <h3 className="text-sm font-extrabold text-[#0A0F1D] mb-1">
                              {proj.title}
                            </h3>
                            <p className="text-xs text-[#475569] leading-relaxed mb-2.5">
                              {proj.summary}
                            </p>
                          </div>
                          <div className="font-mono-code text-[10px] text-[#475569]">
                            {proj.stack}
                          </div>
                        </div>
                      ))}
                </div>
              </section>
            </div>

            {/* Secondary Column (4 Cols): Academic Credentials, Architectural Matrix, Certifications & Endorsement */}
            <div className="lg:col-span-4 space-y-10">
              {/* Section 04: Academic Credentials (Kabul Polytechnic University) */}
              <section>
                <div className="flex items-baseline justify-between border-b border-[#0A0F1D] pb-2 mb-4">
                  <h2
                    className={`text-xs text-[#0A0F1D] font-extrabold ${
                      isFa ? 'tracking-normal' : 'font-mono-code uppercase tracking-[0.18em]'
                    }`}
                  >
                    {isFa ? '۰۴ / تحصیلات اکادمیک' : '04 / ACADEMIC CREDENTIALS'}
                  </h2>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#9A7432] font-bold tracking-normal">
                    <span>{isFa ? '۱۳۹۴ — ۱۳۹۸' : '2015 — 2019'}</span>
                    <span>{isFa ? 'رتبه ممتاز (۳.۸۶/۴.۰)' : 'GPA: 3.86 / 4.0'}</span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[#0A0F1D]">
                    {isFa
                      ? 'لیسانس مهندسی کمپیوتر (نرم‌افزار)'
                      : 'B.Sc. in Computer Software Engineering'}
                  </h3>
                  <div className="text-xs font-bold text-[#475569]">
                    {isFa
                      ? 'پوهنتون پولی‌تخنیک کابل — پوهنځی کمپیوتر ساینس'
                      : 'Kabul Polytechnic University (KPU) — Faculty of Computer Science'}
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed pt-1">
                    {isFa
                      ? 'پایان‌نامه: طراحی و بهینه‌سازی معماری وب توزیع‌شده برای شبکه‌های کم‌ظرفیت در افغانستان.'
                      : 'Honors Thesis: Distributed Web Caching & Resilient State Synchronization for Low-Bandwidth Regional Networks.'}
                  </p>
                </div>
              </section>

              {/* Section 05: Technical Architecture & Proficiency Matrix */}
              <section>
                <div className="flex items-baseline justify-between border-b border-[#0A0F1D] pb-2 mb-4">
                  <h2
                    className={`text-xs text-[#0A0F1D] font-extrabold ${
                      isFa ? 'tracking-normal' : 'font-mono-code uppercase tracking-[0.18em]'
                    }`}
                  >
                    {isFa ? '۰۵ / تخصص‌های فنی و معماری' : '05 / ARCHITECTURAL MATRIX'}
                  </h2>
                </div>

                <div className="space-y-4">
                  {(isFa
                    ? [
                        {
                          domain: 'معماری فرانت‌اند و دیزاین‌سیستم',
                          pct: 98,
                          label: '۹۸٪',
                          items: 'TypeScript · React 19 · Next.js · Tailwind CSS',
                        },
                        {
                          domain: 'مهندسی بک‌اند و سیستم‌های زنده',
                          pct: 94,
                          label: '۹۴٪',
                          items: 'Node.js · PostgreSQL · WebSockets · REST/GraphQL',
                        },
                        {
                          domain: 'پایداری آفلاین و سرعت (Web Vitals)',
                          pct: 96,
                          label: '۹۶٪',
                          items: 'Service Workers · IndexedDB · Sub-Second TTI',
                        },
                        {
                          domain: 'بومی‌سازی عمیق RTL و دسترس‌پذیری',
                          pct: 99,
                          label: '۹۹٪',
                          items: 'WCAG AAA · Dari/Pashto/English Multi-Script UI',
                        },
                      ]
                    : [
                        {
                          domain: 'Frontend Architecture & Design Systems',
                          pct: 98,
                          label: '98%',
                          items: 'TypeScript · React 19 · Next.js · Tailwind CSS',
                        },
                        {
                          domain: 'Backend & Real-Time Telemetry',
                          pct: 94,
                          label: '94%',
                          items: 'Node.js · PostgreSQL · WebSockets · REST/GraphQL',
                        },
                        {
                          domain: 'Offline-First & Core Web Vitals',
                          pct: 96,
                          label: '96%',
                          items: 'Service Workers · IndexedDB · Sub-Second TTI',
                        },
                        {
                          domain: 'Multi-Script RTL/LTR & Accessibility',
                          pct: 99,
                          label: '99%',
                          items: 'WCAG AAA · Dari/Pashto/English Enterprise UI',
                        },
                      ]
                  ).map((skill) => (
                    <div key={skill.domain} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#0A0F1D]">{skill.domain}</span>
                        <span className="font-mono-code text-[11px] text-[#9A7432] font-bold">
                          {skill.label}
                        </span>
                      </div>
                      <div className="w-full h-[2px] bg-[#E2E6EE]">
                        <div
                          className="h-full bg-[#0A0F1D]"
                          style={{ width: `${skill.pct}%` }}
                        />
                      </div>
                      <div className="font-mono-code text-[10px] text-[#475569]">
                        {skill.items}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 06: International Certifications & Honors */}
              <section>
                <div className="flex items-baseline justify-between border-b border-[#0A0F1D] pb-2 mb-4">
                  <h2
                    className={`text-xs text-[#0A0F1D] font-extrabold ${
                      isFa ? 'tracking-normal' : 'font-mono-code uppercase tracking-[0.18em]'
                    }`}
                  >
                    {isFa ? '۰۶ / گواهینامه‌های بین‌المللی' : '06 / CERTIFICATIONS & HONORS'}
                  </h2>
                </div>
                <ul className="space-y-3 text-xs">
                  <li className="border-b border-[#E2E6EE] pb-2.5">
                    <div className="font-mono-code text-[10px] text-[#9A7432] font-bold">
                      AWS · 2024 (۱۴۰۳)
                    </div>
                    <div className="font-bold text-[#0A0F1D]">
                      AWS Certified Solutions Architect — Associate
                    </div>
                  </li>
                  <li className="border-b border-[#E2E6EE] pb-2.5">
                    <div className="font-mono-code text-[10px] text-[#9A7432] font-bold">
                      GOOGLE · 2023 (۱۴۰۲)
                    </div>
                    <div className="font-bold text-[#0A0F1D]">
                      Google Mobile Web & Core Web Vitals Specialist
                    </div>
                  </li>
                  <li>
                    <div className="font-mono-code text-[10px] text-[#9A7432] font-bold">
                      LINUX FOUNDATION · 2022 (۱۴۰۱)
                    </div>
                    <div className="font-bold text-[#0A0F1D]">
                      OpenJS Node.js Application Developer (JSNAD)
                    </div>
                  </li>
                </ul>
              </section>

              {/* Section 07: Languages */}
              <section>
                <div className="flex items-baseline justify-between border-b border-[#0A0F1D] pb-2 mb-4">
                  <h2
                    className={`text-xs text-[#0A0F1D] font-extrabold ${
                      isFa ? 'tracking-normal' : 'font-mono-code uppercase tracking-[0.18em]'
                    }`}
                  >
                    {isFa ? '۰۷ / زبان‌های ارتباطی' : '07 / LANGUAGES'}
                  </h2>
                </div>
                <div className="divide-y divide-[#E2E6EE] text-xs">
                  <div className="py-2 flex items-center justify-between">
                    <span className="font-bold text-[#0A0F1D]">
                      {isFa ? 'دری / فارسی' : 'Dari / Persian'}
                    </span>
                    <span className="text-[#475569]">
                      {isFa ? 'زبان مادری (سطح عالی نگارش فنی)' : 'Native / Bilingual'}
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span className="font-bold text-[#0A0F1D]">
                      {isFa ? 'پشتو' : 'Pashto'}
                    </span>
                    <span className="text-[#475569]">
                      {isFa ? 'تسلط کامل حرفه‌ای' : 'Full Professional Proficiency'}
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span className="font-bold text-[#0A0F1D]">
                      {isFa ? 'انگلیسی (English)' : 'English'}
                    </span>
                    <span className="text-[#475569]">
                      {isFa ? 'تسلط کامل مهندسی و مذاکره (C1)' : 'Fluent Technical & Executive (C1)'}
                    </span>
                  </div>
                </div>
              </section>

              {/* Section 08: Executive Endorsement */}
              <section className="border-t-2 border-[#0A0F1D] pt-4">
                <span
                  className={`block text-[11px] text-[#9A7432] font-bold mb-2 ${
                    isFa ? 'tracking-normal' : 'font-mono-code text-[10px] uppercase tracking-widest'
                  }`}
                >
                  {isFa ? 'تأییدیه حرفه‌ای' : 'EXECUTIVE ENDORSEMENT'}
                </span>
                <blockquote className="text-xs text-[#0A0F1D] leading-relaxed italic mb-2">
                  {isFa
                    ? '«فرهاد یکی از معدود مهندسانی است که هم‌زمان درک عمیقی از معماری سیستم‌های توزیع‌شده و ظرافت طراحی رابط کاربری در سطح جهانی دارد.»'
                    : '“Farhad combines rare distributed-systems rigor with world-class typographic and UI precision. His offline-first architecture transformed our national reliability.”'}
                </blockquote>
                <div className="text-[11px] font-bold text-[#475569]">
                  {isFa
                    ? '— انجینر حمیدالله رحیمی، رئیس تکنالوژی گروه مالی پامیر'
                    : '— Eng. Hamidullah Rahimi, CTO at Pamir Financial Group'}
                </div>
              </section>
            </div>
          </div>

          {/* Official Archival Authentication Footer & Calligraphic Signature */}
          <footer className="mt-8 pt-6 border-t-2 border-[#0A0F1D] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#475569]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border border-[#0A0F1D] flex items-center justify-center text-[#9A7432] shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="font-bold text-[#0A0F1D]">
                  {isFa
                    ? 'سند رسمی سوانح و کارنامه مهندسی — تأیید شده'
                    : 'VERIFIED ARCHITECTURAL & ENGINEERING DOSSIER'}
                </div>
                <div className="text-[11px] text-[#475569] tracking-normal">
                  {isFa
                    ? 'کابل، افغانستان · به‌روزرسانی: جدی ۱۴۰۵ (December 2026)'
                    : 'Kabul, Afghanistan · Updated: December 2026 (Solar Hijri 1405)'}
                </div>
              </div>
            </div>

            {/* Minimal Vector Calligraphic Signature & Stamp */}
            <div className="flex items-center gap-6 self-end sm:self-auto">
              <div className="text-left" dir="ltr">
                <svg
                  viewBox="0 0 160 36"
                  className="w-32 h-8 text-[#0A0F1D]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 26 C24 8, 34 30, 50 16 C62 6, 70 28, 88 18 C104 9, 122 24, 152 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M36 29 L128 24"
                    stroke="#9A7432"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="font-mono-code text-[9px] tracking-widest uppercase text-[#475569]">
                  F. SEDIQI · KABUL 1405
                </div>
              </div>

              <a
                href="mailto:farhad.sediqi@kabuldev.af"
                className="no-print inline-flex items-center gap-1.5 font-bold text-[#0A0F1D] border border-[#0A0F1D] px-3.5 py-2 hover:bg-[#0A0F1D] hover:text-[#F8FAFC] transition-colors"
              >
                <span>{isFa ? 'تماس مستقیم' : 'Direct Inquiry'}</span>
                <ArrowUpLeft className="w-3.5 h-3.5 text-[#9A7432]" />
              </a>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
};
