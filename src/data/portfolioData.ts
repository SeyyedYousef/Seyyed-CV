export type VisitorRole = 'general' | 'recruiter' | 'client' | 'engineer';

export type ProjectCategory = 'all' | 'fintech' | 'edtech' | 'logistics' | 'editorial';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  role: string;
  client: string;
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  architectureHighlights: string[];
  impactMetrics: ProjectMetric[];
  techStack: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  repoUrl: string;
  featuredForRoles: VisitorRole[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  achievements: string[];
  technologies: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: {
    name: string;
    projectIds: string[];
  }[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  context: string;
}

export interface RoleContent {
  id: VisitorRole;
  label: string;
  headline: string;
  lead: string;
  primaryCta: string;
  focusNote: string;
}

export const PERSONA = {
  name: 'فرهاد صدیقی',
  englishName: 'Farhad Sediqi',
  title: 'مهندس ارشد نرم‌افزار و معمار سیستم‌های وب',
  location: 'کابل، افغانستان',
  email: 'farhad.sediqi@kabuldev.af',
  availability: 'آماده برای پروژه‌های برگزیده و همکاری ریموت',
  portrait: '/src/assets/images/hero_portrait_1796137847963.jpg',
  portraitAlt: 'پرتره استودیویی فرهاد صدیقی، مهندس ارشد نرم‌افزار',
  workspaceImage: '/src/assets/images/bento_workspace_1796137851530.jpg',
  workspaceAlt: 'میز کار مینیمال برنامه‌نویسی همراه با لپ‌تاپ، کیبورد میکانیکی و پیاله چای سبز',
  githubHandle: 'farhadsediqi',
  linkedinHandle: 'farhad-sediqi-eng',
  languages: [
    { name: 'دری', level: 'زبان مادری' },
    { name: 'پشتو', level: 'تسلط کامل کاری' },
    { name: 'انگلیسی', level: 'روان و تخنیکی (C1)' },
  ],
  phone: '+93 70 482 1940',
  executiveSummary:
    'مهندس ارشد نرم‌افزار و معمار سیستم‌های وب با بیش از ۷ سال تجربه عملی در طراحی، توسعه و مقیاس‌دهی پلتفرم‌های مالی (Fintech)، آموزشی و لجستیکی در افغانستان و همکاری‌های بین‌المللی. متخصص در ساخت سیستم‌های پایدار برای شبکه‌های ناپایدار، معماری فرانت‌اند تایپ‌سیف و رهبری تیم‌های تخنیکی.',
};

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  honors: string;
}

export const EDUCATIONS: EducationItem[] = [
  {
    id: 'edu-kabul-polytechnic',
    degree: 'لیسانس انجنیری کمپیوتر و انفورماتیک (B.Sc. Computer Science)',
    institution: 'پوهنتون پولی‌تخنیک کابل',
    period: '۱۳۹۴ — ۱۳۹۸',
    location: 'کابل، افغانستان',
    honors: 'فارغ‌التحصیل ممتاز پوهنځی کمپیوتر ساینس · پروژه پایانی در زمینه سیستم‌های توزیع‌شده',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-aws',
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    year: '۱۴۰۳',
  },
  {
    id: 'cert-frontend',
    title: 'Advanced Web Performance & Distributed Systems',
    issuer: 'Frontend Masters / Linux Foundation',
    year: '۱۴۰۲',
  },
];

export const HERO_METRICS = [
  { value: '+۷ سال', label: 'تجربه ساخت محصولات وب و سیستم‌های مقیاس‌پذیر' },
  { value: '۴۸ هزار+', label: 'کاربر فعال ماهانه روی پلتفرم‌های در حال اجرا' },
  { value: '۹۹/۱۰۰', label: 'میانگین امتیاز سرعت و عملکرد در Lighthouse' },
  { value: '۱۸ پروژه', label: 'تحویل موفق برای تیم‌های داخلی و بین‌المللی' },
];

export const ROLE_CONTENT_MAP: Record<VisitorRole, RoleContent> = {
  general: {
    id: 'general',
    label: 'نمای عمومی',
    headline: 'محصولات وبِ سریع، دقیق و ماندگار طراحی و مهندسی می‌کنم.',
    lead: 'من فرهاد صدیقی هستم؛ مهندس ارشد نرم‌افزار مستقر در کابل. میان معماری مطمئن بک‌اند و ظرافت رابط کاربری پل می‌سازم تا نرم‌افزارها در شرایط واقعی ساده، سریع و قابل اعتماد کار کنند.',
    primaryCta: 'شروع گفتگو و همکاری',
    focusNote: 'متمرکز بر سیستم‌های مالی، پلتفرم‌های آموزشی و داشبوردهای پرترافیک.',
  },
  recruiter: {
    id: 'recruiter',
    label: 'برای کارفرما',
    headline: 'رهبری تخنیکی، کدنویسی تمیز و تحویل به‌موقع در مقیاس تولید.',
    lead: 'با بیش از ۷ سال سابقه در TypeScript، React، Node.js و معماری ابری، تیم‌ها را در ساخت سیستم‌های پایدار، کاهش بدهی تخنیکی و بالا بردن کیفیت تجربه کاربری همراهی می‌کنم.',
    primaryCta: 'مشاهده و چاپ خلص سوانح',
    focusNote: 'آماده برای نقش‌های Senior Full-Stack / Staff Frontend به‌صورت ریموت یا حضوری.',
  },
  client: {
    id: 'client',
    label: 'برای مشتری پروژه',
    headline: 'ایده تجاری شما را به یک محصول دیجیتال مطمئن و درآمدزا تبدیل می‌کنم.',
    lead: 'از تحلیل نیاز و طراحی تجربه کاربری تا پیاده‌سازی کامل و استقرار روی سرور، تمام مراحل ساخت وب‌اپلیکیشن شما با شفافیت کامل، زمان‌بندی دقیق و پشتیبانی واقعی انجام می‌شود.',
    primaryCta: 'درخواست مشاوره پروژه',
    focusNote: 'تجربه مستقیم در راه‌اندازی سیستم‌های پرداخت، آموزش آنلاین و پلتفرم‌های سازمانی.',
  },
  engineer: {
    id: 'engineer',
    label: 'برای همکار تخنیکی',
    headline: 'معماری تمیز، انیمیشن‌های ۶۰ فریم و صفر پیچیدگی بی‌مورد.',
    lead: 'به کدنویسی تایپ‌سیف، کشینگ هوشمند برای انترنت‌های ناپایدار، طراحی سیستم‌های دیزاین دسترس‌پذیر و تست‌های اتوماتیک باور دارم. اینجا جزئیات معماری و تصمیم‌های تخنیکی هر پروژه را می‌بینید.',
    primaryCta: 'بررسی معماری پروژه‌ها',
    focusNote: 'استک اصلی: TypeScript · React 19 · Next.js · Node.js · PostgreSQL · Redis.',
  },
};

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'همه کارها' },
  { id: 'fintech', label: 'فین‌تک' },
  { id: 'edtech', label: 'آموزش' },
  { id: 'logistics', label: 'لجستیک' },
  { id: 'editorial', label: 'وب خلاقانه' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pamirpay',
    number: '۰۱',
    title: 'پامیر پی — سیستم پرداخت و کیف‌پول دیجیتال',
    englishTitle: 'PamirPay Fintech Suite',
    category: 'fintech',
    categoryLabel: 'فین‌تک',
    year: '۱۴۰۴',
    role: 'معمار ارشد فرانت‌اند و سیستم‌های پرداخت',
    client: 'گروه مالی پامیر، کابل',
    tagline: 'تجربه انتقال وجه و مدیریت حساب با پایداری بالا حتی روی انترنت ضعیف.',
    summary:
      'بازطراحی کامل پنل وب و وب‌اپلیکیشن مالی برای بیش از ۴۸ هزار کاربر و ۲۴۰ فروشگاه شریک، با تمرکز بر سرعت ثبت تراکنش و شفافیت گزارش‌های مالی.',
    problem:
      'نسخه قبلی در شبکه‌های موبایل ۳G با تأخیر شدید و ثبت تراکنش‌های تکراری مواجه بود که باعث افت اعتماد مشتریان و افزایش تماس‌های پشتیبانی شده بود.',
    solution:
      'معماری صف‌بندی آفلاین همراه با کلیدهای یکتا (Idempotency Keys)، رابط کاربری سبک و تایید دو مرحله‌ای آنی طراحی شد تا هیچ تراکنشی دو بار ثبت نشود و صفحه در کمتر از ۱.۱ ثانیه باز شود.',
    architectureHighlights: [
      'پیاده‌سازی Idempotent Transaction Queue برای جلوگیری کامل از پرداخت تکراری',
      'طراحی دیزاین سیستم اختصاصی دوزبانه (دری / انگلیسی) با پشتیبانی کامل از ارقام جدولی',
      'کاهش حجم باندل جاوااسکریپت از ۷۴۰ کیلوبایت به ۱۸۵ کیلوبایت',
    ],
    impactMetrics: [
      { value: '۶۲٪-', label: 'کاهش خطاهای تراکنش در شش ماه اول' },
      { value: '۴۸ هزار+', label: 'کاربر فعال ماهانه در سراسر کشور' },
      { value: '۱.۱ ثانیه', label: 'میانگین بارگذاری روی انترنت موبایل' },
    ],
    techStack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis'],
    image: '/src/assets/images/project_pamirpay_1796137849087.jpg',
    imageAlt: 'نمایش رابط کاربری وب و موبایل سیستم مالی پامیر پی روی لپ‌تاپ و گوشی',
    liveUrl: 'https://pamirpay.example.af',
    repoUrl: 'https://github.com/farhadsediqi/pamirpay-architecture',
    featuredForRoles: ['general', 'recruiter', 'client', 'engineer'],
  },
  {
    id: 'bamedanesh',
    number: '۰۲',
    title: 'بامِ دانش — پلتفرم آموزش آنلاین و صنف زنده',
    englishTitle: 'Bam-e-Danesh EdTech',
    category: 'edtech',
    categoryLabel: 'آموزش',
    year: '۱۴۰۴',
    role: 'مهندس فول‌استک و طراح تجربه کاربری',
    client: 'ابتکار آموزشی بامِ دانش',
    tagline: 'صنف‌های درسی، یادداشت‌های هم‌زمان و آزمون‌های تعاملی با مصرف کم انترنت.',
    summary:
      'پلتفرم جامع یادگیری آنلاین برای محصلین پوهنتون و شاگردان مکتب در ولایات مختلف که به دسترسی پایدار، ویدیوهای کم‌حجم و دانلود آفلاین درس‌ها نیاز داشتند.',
    problem:
      'بیشتر محصلین به دلیل هزینه بلند انترنت و قطعی برق نمی‌توانستند ویدیوهای درسی سنگین را به‌طور پیوسته تماشا کنند و پیشرفت درسی خود را از دست می‌دادند.',
    solution:
      'پخش‌کننده ویدیویی با تغییر خودکار کیفیت (Adaptive Bitrate)، ذخیره محلی یادداشت‌ها در IndexedDB و همگام‌سازی خودکار پس از وصل شدن دوباره انترنت ساخته شد.',
    architectureHighlights: [
      'همگام‌سازی آفلاین یادداشت‌ها و پیشرفت درس با IndexedDB و Service Workers',
      'پخش تطبیقی ویدیو که مصرف دیتا را بدون افت خوانایی تخته درس کاهش می‌دهد',
      'رابط کاربری کاملاً دسترس‌پذیر با پشتیبانی از کیبورد و حالت شب کم‌فشار برای چشم',
    ],
    impactMetrics: [
      { value: '۵۵٪-', label: 'کاهش مصرف انترنت برای هر ساعت صنف درسی' },
      { value: '۳۲ هزار', label: 'محصل ثبت‌نام‌شده از ۱۸ ولایت' },
      { value: '۴.۹ از ۵', label: 'رضایت استادان و شاگردان در نظرسنجی سالانه' },
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'WebRTC'],
    image: '/src/assets/images/project_bamedanesh_1796137848673.jpg',
    imageAlt: 'نمای پلتفرم آموزش آنلاین بامِ دانش روی لپ‌تاپ با بخش ویدیو و یادداشت درس',
    liveUrl: 'https://bamedanesh.example.af',
    repoUrl: 'https://github.com/farhadsediqi/bamedanesh-lms',
    featuredForRoles: ['general', 'client', 'recruiter'],
  },
  {
    id: 'rahgosha',
    number: '۰۳',
    title: 'راهگشا — سامانه هوشمند رهگیری ناوگان و بار',
    englishTitle: 'Rahgosha Fleet Telemetry',
    category: 'logistics',
    categoryLabel: 'ترانسپورت و لجستیک',
    year: '۱۴۰۳',
    role: 'سرپرست تیم مهندسی وب',
    client: 'شبکه ترانسپورتی راهگشا',
    tagline: 'نظارت لحظه‌ای بر صدها موتر باربری و محاسبه دقیق زمان رسیدن محموله‌ها.',
    summary:
      'داشبورد عملیاتی تمام‌صفحه برای شرکت‌های حمل‌ونقل منطقه‌ای جهت مشاهده موقعیت زنده وسایط، مصرف تیل، هشدارهای مسیر و صدور گزارش‌های روزانه.',
    problem:
      'تیم عملیات مجبور بود وضعیت هر محموله را با تماس‌های تلفنی مکرر بررسی کند و در جدول‌های اکسل ثبت نماید که هم زمان‌بر بود و هم خطای انسانی داشت.',
    solution:
      'یک داشبورد زنده مبتنی بر WebSocket و نقشه وکتوری سریع ساخته شد که وضعیت ۲۰۰+ وسیله نقلیه را هم‌زمان بدون افت فریم نمایش می‌دهد و گزارش‌های تحویل را خودکار تولید می‌کند.',
    architectureHighlights: [
      'به‌روزرسانی لحظه‌ای موقعیت وسایط با WebSocket و مجازی‌سازی لیست‌ها برای ۶۰ فریم ثابت',
      'سیستم هشدار هوشمند برای تأخیر مسیر و توقف‌های غیرمعمول',
      'طراحی تم تیره تخصصی برای اتاق‌های کنترل شبانه‌روزی',
    ],
    impactMetrics: [
      { value: '۱۸ ساعت', label: 'صرفه‌جویی هفتگی برای تیم عملیات' },
      { value: '۹۹.۴٪', label: 'دقت در پیش‌بینی زمان تحویل محموله‌ها' },
      { value: '۲۱۰+', label: 'موتر باربری متصل در مسیرهای تجارتی' },
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'Docker'],
    image: '/src/assets/images/project_rahgosha_1796137850879.jpg',
    imageAlt: 'داشبورد تیره رهگیری ناوگان و نقشه مسیرهای سامانه راهگشا روی مانیتور عریض',
    liveUrl: 'https://rahgosha.example.af',
    repoUrl: 'https://github.com/farhadsediqi/rahgosha-telemetry',
    featuredForRoles: ['recruiter', 'engineer', 'client'],
  },
  {
    id: 'kabul-archive',
    number: '۰۴',
    title: 'نگارخانه کابل — آرشیف دیجیتال معماری و هنر',
    englishTitle: 'Kabul Architectural Archive',
    category: 'editorial',
    categoryLabel: 'وب خلاقانه',
    year: '۱۴۰۳',
    role: 'طراح تعامل و توسعه‌دهنده فرانت‌اند',
    client: 'بنیاد فرهنگی میراث معاصر',
    tagline: 'روایت بصری و تعاملی از معماری تاریخی و معاصر افغانستان در وب.',
    summary:
      'وب‌سایت نمایشگاهی و آرشیف پژوهشی با تایپوگرافی مجله‌ای، اسکرول روان و بزرگ‌نمایی دقیق تصاویر تاریخی برای پژوهشگران، معماران و علاقه‌مندان فرهنگ.',
    problem:
      'آرشیف عکس‌های باکیفیت تاریخی به دلیل حجم زیاد تصاویر در مرورگرها کند باز می‌شد و تجربه مرور آن حس یک موزیم و کتاب هنری را منتقل نمی‌کرد.',
    solution:
      'با ترکیب تصاویر تدریجی مدرن، انیمیشن‌های مبتنی بر اسکرول (GPU-only) و جستجوی فوری در آرشیف، تجربه‌ای سینمایی اما فوق‌العاده سبک خلق شد.',
    architectureHighlights: [
      'انیمیشن‌های اسکرول کاملاً مبتنی بر transform و opacity بدون هیچ پرش چیدمان',
      'معماری جستجوی فوری دو‌زبانه بر اساس دوره تاریخی، ولایت و سبک معماری',
      'امتیاز ۹۹ در عملکرد و ۱۰۰ در دسترس‌پذیری Lighthouse',
    ],
    impactMetrics: [
      { value: '۳.۲ برابر', label: 'افزایش میانگین زمان ماندگاری بازدیدکنندگان' },
      { value: '۹۹/۱۰۰', label: 'امتیاز عملکرد فنی روی موبایل و دسکتاپ' },
      { value: '۱,۴۰۰+', label: 'اثر و سند معماری فهرست‌شده با کیفیت بالا' },
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
    image: '/src/assets/images/project_kabul_archive_1796137850759.jpg',
    imageAlt: 'نمایش وب‌سایت آرشیف دیجیتال معماری نگارخانه کابل روی مانیتور و تبلت',
    liveUrl: 'https://kabul-archive.example.af',
    repoUrl: 'https://github.com/farhadsediqi/kabul-archive',
    featuredForRoles: ['general', 'engineer'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: '۰۱. مهندسی فرانت‌اند و رابط کاربری',
    skills: [
      { name: 'TypeScript', projectIds: ['pamirpay', 'bamedanesh', 'rahgosha', 'kabul-archive'] },
      { name: 'React', projectIds: ['pamirpay', 'rahgosha'] },
      { name: 'Next.js', projectIds: ['bamedanesh', 'kabul-archive'] },
      { name: 'Tailwind CSS', projectIds: ['bamedanesh', 'kabul-archive'] },
      { name: 'Motion', projectIds: ['kabul-archive'] },
    ],
  },
  {
    id: 'backend',
    title: '۰۲. بک‌اند، دیتا و سیستم‌های زنده',
    skills: [
      { name: 'Node.js', projectIds: ['pamirpay', 'rahgosha'] },
      { name: 'PostgreSQL', projectIds: ['pamirpay', 'bamedanesh'] },
      { name: 'Redis', projectIds: ['pamirpay'] },
      { name: 'WebSockets', projectIds: ['rahgosha'] },
      { name: 'WebRTC', projectIds: ['bamedanesh'] },
      { name: 'Docker', projectIds: ['rahgosha'] },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-pamir',
    period: '۱۴۰۲ — اکنون',
    role: 'مهندس ارشد نرم‌افزار و معمار فرانت‌اند',
    company: 'گروه مالی پامیر (PamirPay)',
    location: 'کابل · حضوری و هیبرید',
    summary:
      'هدایت معماری وب‌اپلیکیشن‌های مالی، طراحی دیزاین سیستم سازمانی و رهبری تیم ۵ نفره توسعه‌دهندگان فرانت‌اند.',
    achievements: [
      'کاهش ۶۲ درصدی خطاهای تراکنش در شبکه‌های موبایل ناپایدار با طراحی صف آفلاین امن.',
      'ایجاد کتابخانه کامپوننت مشترک دوزبانه (دری و انگلیسی) که سرعت توسعه ویژگی‌های جدید را ۴۰٪ افزایش داد.',
      'راه‌اندازی تست‌های اتوماتیک سرتاسری و پایش عملکرد واقعی کاربران (RUM).',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'exp-rahgosha',
    period: '۱۴۰۰ — ۱۴۰۲',
    role: 'توسعه‌دهنده ارشد فول‌استک',
    company: 'شبکه ترانسپورتی راهگشا',
    location: 'کابل · تمام‌وقت',
    summary:
      'طراحی و پیاده‌سازی سامانه رهگیری لحظه‌ای ناوگان و APIهای مرکزی گزارش‌گیری برای مسیرهای تجارتی.',
    achievements: [
      'ساخت داشبورد زنده با WebSocket که بیش از ۲۱۰ وسیله نقلیه را هم‌زمان بدون افت سرعت مدیریت می‌کند.',
      'بهینه‌سازی کوئری‌های پایگاه داده و کاهش میانگین پاسخ‌دهی سرور از ۹۵۰ میلی‌ثانیه به ۱۱۰ میلی‌ثانیه.',
      'آموزش و راهنمایی ۳ برنامه‌نویس تازه‌کار برای پیوستن به تیم محصول.',
    ],
    technologies: ['React', 'Node.js', 'WebSockets', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'exp-freelance',
    period: '۱۳۹۸ — ۱۴۰۰',
    role: 'مهندس وب و طراح تجربه کاربری مستقل',
    company: 'همکاری با استارتاپ‌ها و نهادهای فرهنگی',
    location: 'ریموت · افغانستان و اروپا',
    summary:
      'همکاری مستقیم با بنیان‌گذاران استارتاپ‌ها برای تبدیل ایده‌ها به محصولات اولیه (MVP) و وب‌سایت‌های پرسرعت.',
    achievements: [
      'تحویل بیش از ۱۰ پروژه وب و اپلیکیشن تحت وب برای مشتریان آموزشی، فرهنگی و تجارتی.',
      'دستیابی به امتیاز بالای ۹۵ در Core Web Vitals برای تمام وب‌سایت‌های تحویل‌شده.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'قبل از پیوستن فرهاد، مشتریان ما روی انترنت موبایل مدام با خطای پرداخت روبه‌رو می‌شدند. او نه‌تنها معماری سیستم را اصولی بازسازی کرد، بلکه رابط کاربری را آن‌قدر ساده ساخت که تماس‌های پشتیبانی ما به نصف رسید.',
    author: 'حامد رحیمی',
    role: 'مدیر محصول ارشد',
    organization: 'گروه مالی پامیر',
    context: 'پروژه پامیر پی · ۱۴۰۴',
  },
  {
    id: 'test-2',
    quote:
      'کار کردن با فرهاد یعنی آرامش خاطر از نظر کیفیت و زمان‌بندی. درک عمیق او از هر دو دنیای دیزاین و مهندسی باعث شد پلتفرم آموزشی ما در ولایات با انترنت ضعیف نیز به‌نرمی کار کند.',
    author: 'مریم عظیمی',
    role: 'هم‌بنیان‌گذار و مدیر اجرایی',
    organization: 'ابتکار آموزشی بامِ دانش',
    context: 'پروژه بامِ دانش · ۱۴۰۴',
  },
  {
    id: 'test-3',
    quote:
      'تسلط فرهاد روی جزئیات عملکردی و کدنویسی تمیز کم‌نظیر است. داشبورد زنده ناوگان که او طراحی کرد، هر هفته نزدیک به ۱۸ ساعت از وقت تیم عملیات ما را ذخیره می‌کند.',
    author: 'نثاراحمد کریمی',
    role: 'رئیس عملیات تخنیکی',
    organization: 'شبکه ترانسپورتی راهگشا',
    context: 'پروژه راهگشا · ۱۴۰۳',
  },
];

export const PRINCIPLES = [
  {
    number: '۰۱',
    title: 'سرعت بخشی از زیبایی است',
    description:
      'سایتی که در موبایل کند باز شود، هرچقدر هم گرافیک پرزرق‌وبرق داشته باشد شکست خورده است. عملکرد زیر یک ثانیه خط قرمز من است.',
  },
  {
    number: '۰۲',
    title: 'وضوح به جای پیچیدگی',
    description:
      'بهترین رابط کاربری آن است که کاربر بدون نیاز به راهنما، در همان نگاه اول مسیر درست را پیدا کند.',
  },
  {
    number: '۰۳',
    title: 'کد قابل نگهداری برای آینده',
    description:
      'نرم‌افزار فقط برای امروز نوشته نمی‌شود؛ معماری تمیز، تایپ‌سیف و مستند باعث می‌شود تیم‌ها سال‌ها بدون دردسر روی آن بسازند.',
  },
];
