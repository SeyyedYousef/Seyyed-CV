import React, { useEffect, useRef, useState } from 'react';
import { Search, X, ArrowUpLeft } from 'lucide-react';
import { CommandItem, searchCommands } from '../utils/portfolioLogic';

export interface CommandActionItem extends CommandItem {
  actionType: 'navigate' | 'project' | 'action';
  target: string;
}

const DEFAULT_COMMANDS: CommandActionItem[] = [
  {
    id: 'cmd-projects',
    title: 'مشاهده کارهای برگزیده',
    subtitle: 'پرش به بخش پروژه‌ها و مطالعات موردی',
    section: 'ناوبری',
    keywords: ['projects', 'work', 'کارها', 'پروژه'],
    actionType: 'navigate',
    target: '#projects',
  },
  {
    id: 'cmd-resume',
    title: 'مشاهده و چاپ خلص سوانح (CV)',
    subtitle: 'باز کردن نسخه رسمی A4 دو‌زبانه (دری و انگلیسی)',
    section: 'اقدامات سریع',
    keywords: ['cv', 'resume', 'سوانح', 'رزومه'],
    actionType: 'action',
    target: 'open-resume',
  },
  {
    id: 'cmd-about',
    title: 'مسیر کاری و تخصص‌ها',
    subtitle: 'پرش به بخش سوابق حرفه‌ای',
    section: 'ناوبری',
    keywords: ['about', 'experience', 'درباره', 'سابقه'],
    actionType: 'navigate',
    target: '#about',
  },
  {
    id: 'cmd-contact',
    title: 'تماس مستقیم و همکاری',
    subtitle: 'پرش به بخش ارتباط و ارسال پیام',
    section: 'ناوبری',
    keywords: ['contact', 'email', 'تماس', 'ایمیل'],
    actionType: 'navigate',
    target: '#contact',
  },
];

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onExecuteCommand: (item: CommandActionItem) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onExecuteCommand,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = searchCommands(DEFAULT_COMMANDS, query) as CommandActionItem[];

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      }
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        onExecuteCommand(filtered[selectedIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose, onExecuteCommand]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی سریع"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-[#0A0F1D]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FFFFFF] border border-[#E2E6EE] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E2E6EE]">
          <Search className="w-4 h-4 text-[#475569] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="جستجو در بخش‌ها و پروژه‌ها..."
            className="w-full bg-transparent text-sm text-[#0A0F1D] placeholder:text-[#64748B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="p-1 text-[#475569] hover:text-[#0A0F1D] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-[#E2E6EE]">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#475569]">
              موردی یافت نشد.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => onExecuteCommand(item)}
                  className={`w-full flex items-center justify-between px-5 py-3.5 text-right transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#0A0F1D] text-[#F8FAFC]' : 'text-[#0A0F1D] hover:bg-[#F1F4F9]'
                  }`}
                >
                  <div>
                    <div className="text-sm font-medium">{item.title}</div>
                    <div
                      className={`text-xs ${
                        isSelected ? 'text-[#94A3B8]' : 'text-[#475569]'
                      }`}
                    >
                      {item.subtitle}
                    </div>
                  </div>
                  <ArrowUpLeft
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[#D4AF6A]' : 'text-[#475569]'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
