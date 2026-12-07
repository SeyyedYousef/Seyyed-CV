import React, { useRef, useState } from 'react';
import { ArrowUpLeft, Check } from 'lucide-react';
import { validateContactForm } from '../utils/portfolioLogic';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [magOffset, setMagOffset] = useState({ x: 0, y: 0 });
  const emailBtnRef = useRef<HTMLButtonElement>(null);

  const emailAddress = 'farhad.sediqi@kabuldev.af';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleMagneticMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
    setMagOffset({ x: Number(dx.toFixed(1)), y: Number(dy.toFixed(1)) });
  };

  const resetMagnetic = () => setMagOffset({ x: 0, y: 0 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({
      name,
      email,
      collaborationType: 'همکاری',
      message,
    });
    if (!validation.isValid) {
      const firstErr = Object.values(validation.errors)[0];
      setError(firstErr || 'لطفاً تمام موارد را به درستی وارد نمایید.');
      return;
    }
    setError(null);
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#0A0F1D] text-[#F8FAFC] pt-28 pb-16 sm:pt-44 sm:pb-20 overflow-hidden"
    >
      {/* Subtle Champagne Gold Architectural Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 w-[620px] h-[620px] rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 106, 0.35) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        {/* Monumental Invitation */}
        <div className="pb-20 sm:pb-28 border-b border-[#1E293B]">
          <span className="block text-xs text-[#D4AF6A] font-bold tracking-normal mb-4">
            <span className="font-mono-code">۰۴</span> / ارتباط مستقیم
          </span>
          <h2
            id="contact-heading"
            className="font-display-farsi text-[clamp(2.8rem,7.5vw,6.8rem)] leading-[0.98] tracking-tight text-[#F8FAFC] mb-10"
          >
            بیایید بسازیم.
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
            <button
              ref={emailBtnRef}
              type="button"
              onClick={handleCopyEmail}
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
              data-cursor="کاپی"
              style={{
                transform: `translate3d(${magOffset.x}px, ${magOffset.y}px, 0)`,
                transition:
                  magOffset.x === 0 && magOffset.y === 0
                    ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'transform 0.1s ease-out',
              }}
              className="group inline-flex items-center gap-4 text-left font-mono-code text-xl sm:text-3xl md:text-4xl text-[#D4AF6A] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <span>{emailAddress}</span>
              <span className="text-xs font-sans font-normal text-[#94A3B8] group-hover:text-[#D4AF6A] transition-colors">
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-[#D4AF6A]">
                    <Check className="w-4 h-4" /> کاپی شد
                  </span>
                ) : (
                  'کاپی ایمیل'
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="self-start sm:self-auto inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F8FAFC] border border-[#D4AF6A]/60 px-6 py-3.5 hover:bg-[#D4AF6A] hover:text-[#0A0F1D] hover:border-[#D4AF6A] transition-colors cursor-pointer"
            >
              <span>{showForm ? 'بستن فرم پیام' : 'ارسال پیام کوتاه'}</span>
              <ArrowUpLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Collapsible Minimal Message Drawer */}
          {showForm && (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-12 pt-12 border-t border-[#1E293B] max-w-2xl space-y-6"
            >
              {sent ? (
                <div className="py-6 text-[#D4AF6A] text-base font-medium">
                  پیام شما ثبت شد. به زودی پاسخ خواهم داد.
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="c-name" className="block text-xs text-[#94A3B8] mb-2">
                        نام شما
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="نام و تخلص"
                        className="w-full bg-transparent border-b border-[#1E293B] py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#D4AF6A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs text-[#94A3B8] mb-2">
                        ایمیل
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        dir="ltr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full bg-transparent border-b border-[#1E293B] py-3 text-sm text-left font-mono-code text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#D4AF6A]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="block text-xs text-[#94A3B8] mb-2">
                      شرح کوتاه پروژه یا پیام
                    </label>
                    <textarea
                      id="c-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="در چه موردی همکاری کنیم؟"
                      className="w-full bg-transparent border-b border-[#1E293B] py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#D4AF6A] resize-none"
                    />
                  </div>
                  {error && <p className="text-xs text-[#F87171]">{error}</p>}
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#D4AF6A] text-[#0A0F1D] px-7 py-3 text-xs sm:text-sm font-bold hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <span>ثبت و ارسال</span>
                    <ArrowUpLeft className="w-4 h-4" />
                  </button>
                </>
              )}
            </form>
          )}
        </div>

        {/* Minimal Footer Bottom Line */}
        <div className="pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <div className="flex items-center gap-8">
            <a
              href="https://github.com/farhadsediqi"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#D4AF6A] transition-colors"
            >
              گیت‌هاب
            </a>
            <a
              href="https://linkedin.com/in/farhad-sediqi-eng"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#D4AF6A] transition-colors"
            >
              لینکدین
            </a>
            <a
              href={`mailto:${emailAddress}`}
              className="hover:text-[#D4AF6A] transition-colors"
            >
              ایمیل
            </a>
          </div>
          <p className="font-medium">کابل، افغانستان · © ۱۴۰۵ فرهاد صدیقی</p>
        </div>
      </div>
    </footer>
  );
};
