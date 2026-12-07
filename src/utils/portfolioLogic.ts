import {
  ProjectCategory,
  ProjectItem,
  ROLE_CONTENT_MAP,
  RoleContent,
  VisitorRole,
} from '../data/portfolioData';

export interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  section: 'ناوبری' | 'پروژه‌ها' | 'اقدامات سریع' | 'تغییر دیدگاه';
  keywords: string[];
  shortcut?: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  collaborationType: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export interface ActivityCell {
  week: number;
  day: number;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
}

/**
 * Filter projects by category and/or selected technology stack item.
 */
export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  selectedTech: string | null,
): ProjectItem[] {
  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    const matchesTech =
      !selectedTech ||
      project.techStack.some(
        (tech) => tech.toLowerCase() === selectedTech.trim().toLowerCase(),
      );
    return matchesCategory && matchesTech;
  });
}

/**
 * Return tailored messaging for the currently selected visitor role.
 */
export function getRoleContent(role: VisitorRole): RoleContent {
  return ROLE_CONTENT_MAP[role] ?? ROLE_CONTENT_MAP.general;
}

/**
 * Filter Command Palette items across Dari and English titles, subtitles, and keywords.
 */
export function searchCommands(commands: CommandItem[], rawQuery: string): CommandItem[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return commands;
  }

  return commands.filter((item) => {
    const haystack = [
      item.title,
      item.subtitle,
      item.section,
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

/**
 * Validate contact form inputs strictly without substituting fallback values.
 */
export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'لطفاً نام کامل خود را وارد کنید (حداقل ۲ حرف).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'وارد کردن آدرس ایمیل الزامی است.';
  } else if (!emailRegex.test(email)) {
    errors.email = 'لطفاً یک آدرس ایمیل معتبر وارد کنید.';
  }

  if (message.length < 15) {
    errors.message = 'لطفاً پیام یا شرح پروژه را کمی کامل‌تر بنویسید (حداقل ۱۵ حرف).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Format a Date instance into Kabul local time (Asia/Kabul, UTC+4:30) deterministically.
 */
export function formatKabulTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('fa-AF', {
      timeZone: 'Asia/Kabul',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    // Deterministic fallback for environments without full ICU tz data (UTC+4:30)
    const utcMinutes = date.getUTCHours() * 60 + date.getUTCMinutes();
    const kabulTotalMinutes = (utcMinutes + 270) % (24 * 60);
    const hours = String(Math.floor(kabulTotalMinutes / 60)).padStart(2, '0');
    const minutes = String(kabulTotalMinutes % 60).padStart(2, '0');
    return `${hours}:${minutes}`;
  }
}

/**
 * Generate a deterministic 22-week engineering contribution grid for visual activity display.
 */
export function generateActivityMatrix(weeks = 22): {
  cells: ActivityCell[];
  totalCommits: number;
} {
  const cells: ActivityCell[] = [];
  let totalCommits = 0;

  for (let week = 0; week < weeks; week++) {
    for (let day = 0; day < 7; day++) {
      // Deterministic pseudo-random wave with quieter Fridays (day === 6 in Sat-Fri Afghan week)
      const seed = (week * 17 + day * 31 + 13) % 29;
      let count = 0;
      if (day === 6) {
        count = seed > 23 ? 2 : 0;
      } else if (seed > 24) {
        count = 9 + (seed % 4);
      } else if (seed > 17) {
        count = 5 + (seed % 4);
      } else if (seed > 9) {
        count = 2 + (seed % 3);
      } else if (seed > 4) {
        count = 1;
      }

      const level: 0 | 1 | 2 | 3 | 4 =
        count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 8 ? 3 : 4;

      totalCommits += count;
      cells.push({
        week,
        day,
        count,
        level,
        label: `هفته ${week + 1} · ${count} کامیت`,
      });
    }
  }

  return { cells, totalCommits };
}
