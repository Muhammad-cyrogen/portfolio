import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Portfolio database...');

  // 1. AdminConfig (initial temporary password: "admin", forced change on first login)
  const initialPassword = process.env.ADMIN_INITIAL_PASSWORD || 'admin';
  const passwordHash = await bcrypt.hash(initialPassword, 12);

  await prisma.adminConfig.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      passwordHash,
      mustChangePassword: true,
    },
  });

  // 2. SiteSettings
  await prisma.siteSettings.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      siteName: 'Muhammadyusuf',
      seoTitle: {
        uz: 'Muhammadyusuf — Frontend Developer & Raqamli Yechimlar',
        ru: 'Мухаммадюсуф — Frontend Разработчик и Цифровые Решения',
        en: 'Muhammadyusuf — Frontend Developer & Digital Solutions',
      },
      seoDescription: {
        uz: 'Zamonaviy web-saytlar, Telegram botlar va raqamli yechimlar yarataman.',
        ru: 'Создаю современные веб-сайты, Telegram-боты и цифровые решения.',
        en: 'I create modern websites, Telegram bots, and digital solutions.',
      },
      footerText: {
        uz: '© 2026 Muhammadyusuf. Barcha huquqlar himoyalangan.',
        ru: '© 2026 Muhammadyusuf. Все права защищены.',
        en: '© 2026 Muhammadyusuf. All rights reserved.',
      },
      socialLinks: [
        {
          id: 'telegram',
          label: 'Telegram',
          handle: '@franklin_toga',
          url: 'https://t.me/franklin_toga',
          icon: 'Send',
        },
        {
          id: 'telegram-channel',
          label: 'Portfolio Kanal',
          handle: '@muhammadyusuf_portfolio',
          url: 'https://t.me/muhammadyusuf_portfolio',
          icon: 'Megaphone',
        },
        {
          id: 'github',
          label: 'GitHub',
          handle: '@Muhammad-cyrogen',
          url: 'https://github.com/Muhammad-cyrogen',
          icon: 'Github',
        },
        {
          id: 'linkedin',
          label: 'LinkedIn',
          handle: '/in/muhammadyusuf-abdurashidov',
          url: 'https://www.linkedin.com/in/muhammadyusuf-abdurashidov-622375425/',
          icon: 'Linkedin',
        },
        {
          id: 'email',
          label: 'Email',
          handle: 'ysysuvs6718@gmail.com',
          url: 'mailto:ysysuvs6718@gmail.com',
          icon: 'Mail',
        },
      ],
      telegramEnabled: false,
      uiLabels: {
        downloadCv: { uz: 'CV yuklab olish', ru: 'Скачать CV', en: 'Download CV' },
        viewCaseStudy: { uz: 'Batafsil', ru: 'Подробнее', en: 'Case Study' },
        liveDemo: { uz: 'Jonli demo', ru: 'Демо', en: 'Live Demo' },
        sourceCode: { uz: 'GitHub', ru: 'GitHub', en: 'GitHub' },
        sendMessage: { uz: 'Xabar yuborish', ru: 'Отправить сообщение', en: 'Send Message' },
        allProjects: { uz: 'Barchasi', ru: 'Все', en: 'All' },
      },
    },
  });

  // 3. ThemeConfig (Stitch — Emerald Obsidian Studio)
  await prisma.themeConfig.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      activePreset: 'emerald-obsidian',
      darkTokens: {
        '--bg-primary': '#090D0C',
        '--bg-secondary': '#0D1412',
        '--bg-surface': '#121B18',
        '--bg-card': 'rgba(18, 27, 24, 0.72)',
        '--bg-elevated': '#1A2623',
        '--border-color': 'rgba(52, 211, 153, 0.14)',
        '--border-strong': 'rgba(52, 211, 153, 0.32)',
        '--text-primary': '#E6F0EC',
        '--text-secondary': '#9FB3AC',
        '--text-muted': '#6B827A',
        '--accent-primary': '#10B981',
        '--accent-bright': '#34D399',
        '--accent-tertiary': '#4DD0E1',
      },
      lightTokens: {
        '--bg-primary': '#F4F8F7',
        '--bg-secondary': '#EAF2EF',
        '--bg-surface': '#FFFFFF',
        '--bg-card': 'rgba(255, 255, 255, 0.85)',
        '--bg-elevated': '#FFFFFF',
        '--border-color': 'rgba(0, 108, 73, 0.14)',
        '--border-strong': 'rgba(0, 108, 73, 0.3)',
        '--text-primary': '#0D1B17',
        '--text-secondary': '#406657',
        '--text-muted': '#5F7D72',
        '--accent-primary': '#006C49',
        '--accent-bright': '#10B981',
        '--accent-tertiary': '#0E7490',
      },
    },
  });

  // 4. SectionConfig (about & testimonials disabled by default per user request)
  const sections = [
    {
      key: 'hero',
      order: 1,
      isVisible: true,
      navLabel: { uz: 'Bosh sahifa', ru: 'Главная', en: 'Home' },
      eyebrow: { uz: 'Portfolio', ru: 'Портфолио', en: 'Portfolio' },
      heading: { uz: 'Bosh sahifa', ru: 'Главная', en: 'Home' },
      subheading: { uz: '', ru: '', en: '' },
    },
    {
      key: 'about',
      order: 2,
      isVisible: false,
      navLabel: { uz: 'Men haqimda', ru: 'Обо мне', en: 'About' },
      eyebrow: { uz: 'Men haqimda', ru: 'Обо мне', en: 'About Me' },
      heading: {
        uz: 'Interfeysdan avtomatlashtirishgacha ishonchli yechimlar',
        ru: 'Надёжные решения от интерфейса до автоматизации',
        en: 'Engineering reliable products from interface to automation',
      },
      subheading: { uz: '', ru: '', en: '' },
    },
    {
      key: 'projects',
      order: 3,
      isVisible: true,
      navLabel: { uz: 'Loyihalar', ru: 'Проекты', en: 'Projects' },
      eyebrow: { uz: 'Tanlangan ishlar', ru: 'Избранные работы', en: 'Selected Work' },
      heading: { uz: 'Mening loyihalarim', ru: 'Мои проекты', en: 'My Projects' },
      subheading: {
        uz: 'Real biznes vazifalari uchun yaratilgan web-ilovalar va Telegram botlar.',
        ru: 'Веб-приложения и Telegram-боты для реальных бизнес-задач.',
        en: 'Web applications and Telegram bots built for real business needs.',
      },
    },
    {
      key: 'services',
      order: 4,
      isVisible: true,
      navLabel: { uz: 'Xizmatlar', ru: 'Услуги', en: 'Services' },
      eyebrow: { uz: 'Nimalarni taklif qilaman', ru: 'Что я предлагаю', en: 'What I Offer' },
      heading: { uz: 'Mening xizmatlarim', ru: 'Мои услуги', en: 'My Services' },
      subheading: {
        uz: "G'oyadan tayyor raqamli mahsulotgacha kompleks xizmatlar.",
        ru: 'Комплексные услуги от идеи до готового цифрового продукта.',
        en: 'End-to-end digital services from concept to launch.',
      },
    },
    {
      key: 'experience',
      order: 5,
      isVisible: true,
      navLabel: { uz: 'Tajriba', ru: 'Опыт', en: 'Experience' },
      eyebrow: { uz: 'Karyera yo‘li', ru: 'Карьерный путь', en: 'Career Path' },
      heading: { uz: 'Ish tajribam', ru: 'Опыт работы', en: 'Work Experience' },
      subheading: {
        uz: 'Ishlagan joylarim va asosiy loyihaviy tajribalarim.',
        ru: 'Места работы и ключевой проектный опыт.',
        en: 'Places I have worked and key engineering milestones.',
      },
    },
    {
      key: 'skills',
      order: 6,
      isVisible: true,
      navLabel: { uz: 'Texnologiyalar', ru: 'Технологии', en: 'Skills' },
      eyebrow: { uz: 'Stek va vositalar', ru: 'Стек и инструменты', en: 'Stack & Tools' },
      heading: { uz: 'Texnologiyalar', ru: 'Технологии', en: 'Technologies' },
      subheading: {
        uz: 'Kundalik ishlab chiqishda foydalanadigan zamonaviy vositalar.',
        ru: 'Современные инструменты, которые я использую каждый день.',
        en: 'Modern tools and frameworks I work with every day.',
      },
    },
    {
      key: 'testimonials',
      order: 7,
      isVisible: false,
      navLabel: { uz: 'Fikrlar', ru: 'Отзывы', en: 'Testimonials' },
      eyebrow: { uz: 'Mijozlar fikri', ru: 'Отзывы клиентов', en: 'Client Feedback' },
      heading: { uz: 'Mijozlar fikrlari', ru: 'Отзывы клиентов', en: 'Client Testimonials' },
      subheading: { uz: '', ru: '', en: '' },
    },
    {
      key: 'blog',
      order: 8,
      isVisible: true,
      navLabel: { uz: 'Blog', ru: 'Блог', en: 'Blog' },
      eyebrow: { uz: 'Maqolalar', ru: 'Статьи', en: 'Articles' },
      heading: { uz: 'So‘nggi maqolalar', ru: 'Последние статьи', en: 'Latest Articles' },
      subheading: {
        uz: 'Dasturlash, dizayn va avtomatlashtirish bo‘yicha foydali yozuvlar.',
        ru: 'Полезные заметки о разработке, дизайне и автоматизации.',
        en: 'Notes on engineering, design, and automation.',
      },
    },
    {
      key: 'contact',
      order: 9,
      isVisible: true,
      navLabel: { uz: 'Aloqa', ru: 'Контакты', en: 'Contact' },
      eyebrow: { uz: 'Bog‘lanish', ru: 'Связаться', en: 'Get in Touch' },
      heading: {
        uz: 'Loyihangizni muhokama qilaylik',
        ru: 'Обсудим ваш проект',
        en: "Let's discuss your project",
      },
      subheading: {
        uz: 'Xabar qoldiring — eng qisqa vaqtda javob beraman.',
        ru: 'Оставьте сообщение — я отвечу в ближайшее время.',
        en: 'Send a message and I will get back to you shortly.',
      },
    },
  ];

  for (const section of sections) {
    await prisma.sectionConfig.upsert({
      where: { key: section.key },
      update: {},
      create: section,
    });
  }

  // 5. HeroContent
  await prisma.heroContent.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      badge: {
        uz: 'Frontend Developer & Raqamli Yechimlar',
        ru: 'Frontend Разработчик и Цифровые Решения',
        en: 'Frontend Developer & Digital Solutions',
      },
      title: {
        uz: 'Kreativ Dasturchi va Raqamli Yechimlar',
        ru: 'Креативный Разработчик и Цифровые Решения',
        en: 'Creative Developer & Digital Solutions',
      },
      subtitle: {
        uz: 'Zamonaviy web-saytlar, Telegram botlar va raqamli yechimlar yarataman.',
        ru: 'Создаю современные веб-сайты, Telegram-боты и цифровые решения.',
        en: 'I create modern websites, Telegram bots, and digital solutions.',
      },
      codeCard: {
        filename: 'portfolio.config.js',
        name: 'Muhammadyusuf',
        role: 'Frontend Developer',
        stack: ['React', 'Next.js', 'NestJS', 'Figma'],
        focus: 'Digital Solutions',
      },
      stats: [
        { value: '15+', label: { uz: 'Loyihalar', ru: 'Проектов', en: 'Projects' } },
        { value: '8+', label: { uz: 'Vositalar', ru: 'Инструментов', en: 'Tools' } },
        { value: '3', label: { uz: 'Tillar', ru: 'Языка', en: 'Languages' } },
      ],
      ctaPrimary: {
        uz: "Loyihalarni ko'rish",
        ru: 'Смотреть проекты',
        en: 'View Projects',
      },
      ctaSecondary: {
        uz: "Bog'lanish",
        ru: 'Связаться',
        en: 'Contact Me',
      },
    },
  });

  // 6. AboutContent (ready when toggled ON in Admin)
  await prisma.aboutContent.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      title: {
        uz: 'Men haqimda',
        ru: 'Обо мне',
        en: 'About Me',
      },
      bio: {
        uz: "Men Muhammadyusuf Abdurashidov — zamonaviy web-ilovalar, Telegram botlar va biznes jarayonlarini avtomatlashtiruvchi raqamli yechimlar yarataman.",
        ru: 'Я Мухаммадюсуф Абдурашидов — создаю современные веб-приложения, Telegram-боты и цифровые решения для автоматизации бизнеса.',
        en: 'I am Muhammadyusuf Abdurashidov — building modern web applications, Telegram bots, and digital solutions tailored to real business needs.',
      },
      highlights: [
        { uz: 'Full-Stack Yondashuv', ru: 'Full-Stack Подход', en: 'Full-Stack Craft' },
        { uz: 'Telegram Tizimlar', ru: 'Telegram Системы', en: 'Telegram Systems' },
        { uz: 'Avtomatlashtirish', ru: 'Автоматизация', en: 'Automation & Tools' },
      ],
    },
  });

  // 7. Projects (6 from old portfolio)
  const projects = [
    {
      slug: 'fintech-analytics-dashboard',
      category: 'web',
      order: 1,
      isFeatured: true,
      isPublished: true,
      techStack: ['React', 'CSS3', 'Chart.js'],
      liveUrl: 'https://demo.muhammadyusuf.uz/fintech',
      githubUrl: 'https://github.com/muhammadyusuf-dev/fintech-pulse',
      title: {
        uz: 'FinTech Tahlil Paneli',
        ru: 'FinTech Панель Аналитики',
        en: 'FinTech Analytics Dashboard',
      },
      shortDesc: {
        uz: 'Daromad, xarajat va pul oqimini real vaqtda kuzatish uchun zamonaviy web-panel.',
        ru: 'Современная веб-панель для отслеживания доходов, расходов и денежного потока в реальном времени.',
        en: 'Modern web dashboard for tracking revenue, expenses, and cashflow in real time.',
      },
      caseStudy: {
        uz: '<p>Moliyaviy ko‘rsatkichlarni real vaqtda vizuallashtirish uchun yaratilgan interaktiv tahlil paneli.</p>',
        ru: '<p>Интерактивная аналитическая панель для визуализации финансовых показателей в реальном времени.</p>',
        en: '<p>Interactive analytics dashboard built to visualize real-time financial metrics and cashflow.</p>',
      },
    },
    {
      slug: 'telegram-mini-store-bot',
      category: 'telegram',
      order: 2,
      isFeatured: true,
      isPublished: true,
      techStack: ['Telegram API', 'JavaScript', 'Node.js'],
      liveUrl: 'https://t.me/muhammadyusuf_shop_bot',
      githubUrl: 'https://github.com/muhammadyusuf-dev/tg-mini-shop',
      title: {
        uz: "Telegram Mini-Do'kon",
        ru: 'Telegram Мини-Магазин Бот',
        en: 'Telegram Mini-Store Bot',
      },
      shortDesc: {
        uz: 'Katalog, savatcha va tezkor buyurtma qabul qilish tizimiga ega Telegram savdo boti.',
        ru: 'Торговый Telegram-бот с интерактивным каталогом, корзиной и быстрым оформлением заказов.',
        en: 'Automated Telegram commerce bot with interactive catalog, cart, and order tracking.',
      },
      caseStudy: {
        uz: '<p>Kichik va o‘rta bizneslar uchun Telegram ichida to‘liq savdo jarayonini avtomatlashtiruvchi bot.</p>',
        ru: '<p>Бот, автоматизирующий полный цикл продаж внутри Telegram для малого и среднего бизнеса.</p>',
        en: '<p>Automated Telegram storefront streamlining catalog browsing, cart checkout, and order alerts.</p>',
      },
    },
    {
      slug: 'eduflow-learning-portal',
      category: 'web',
      order: 3,
      isFeatured: true,
      isPublished: true,
      techStack: ['React', 'CSS3', 'REST API'],
      liveUrl: 'https://demo.muhammadyusuf.uz/edu',
      githubUrl: 'https://github.com/muhammadyusuf-dev/eduflow-portal',
      title: {
        uz: "EduFlow Ta'lim Portali",
        ru: 'Образовательный портал EduFlow',
        en: 'EduFlow Learning Portal',
      },
      shortDesc: {
        uz: "O'quvchilar reytingi, video darslar va test natijalarini boshqaruvchi interaktiv portal.",
        ru: 'Интерактивный портал для управления видеоуроками, тестами и прогрессом студентов.',
        en: 'Interactive student portal for managing video lessons, quizzes, and progress metrics.',
      },
      caseStudy: {
        uz: '<p>Onlayn kurslar va o‘quvchilarning o‘zlashtirish ko‘rsatkichlarini boshqaruvchi qulay platforma.</p>',
        ru: '<p>Удобная платформа для управления онлайн-курсами и успеваемостью учеников.</p>',
        en: '<p>Student-first learning management portal with video lessons, quizzes, and progress tracking.</p>',
      },
    },
    {
      slug: 'studio-landing-page',
      category: 'web',
      order: 4,
      isFeatured: true,
      isPublished: true,
      techStack: ['HTML', 'CSS', 'Figma'],
      liveUrl: 'https://demo.muhammadyusuf.uz/studio',
      githubUrl: 'https://github.com/muhammadyusuf-dev/emerald-studio',
      title: {
        uz: 'Studiya Landing Sayti',
        ru: 'Лендинг для Студии',
        en: 'Studio Landing Page',
      },
      shortDesc: {
        uz: 'Yuqori konversiyali, animatsiyali va barcha qurilmalarga mos korporativ web-sayt.',
        ru: 'Корпоративный лендинг с высокой конверсией, плавными анимациями и адаптивной вёрсткой.',
        en: 'High-converting corporate landing page with fluid motion and responsive layout.',
      },
      caseStudy: {
        uz: '<p>Tezkor yuklanish va zamonaviy mikro-animatsiyalarga urg‘u berilgan studiya sahifasi.</p>',
        ru: '<p>Страница студии с акцентом на скорость загрузки и современные микро-анимации.</p>',
        en: '<p>Studio landing page focused on conversion, crisp visual hierarchy, and fluid animations.</p>',
      },
    },
    {
      slug: 'automated-reporting-suite',
      category: 'tools',
      order: 5,
      isFeatured: true,
      isPublished: true,
      techStack: ['JavaScript', 'ExcelJS', 'HTML'],
      liveUrl: 'https://demo.muhammadyusuf.uz/reports',
      githubUrl: 'https://github.com/muhammadyusuf-dev/excel-reporter',
      title: {
        uz: 'Hisobotlar Tizimi',
        ru: 'Система Автоматических Отчётов',
        en: 'Automated Reporting Suite',
      },
      shortDesc: {
        uz: "Moliyaviy ma'lumotlarni bir klikda Excel va PDF hisobotlarga aylantiruvchi web-vosita.",
        ru: 'Веб-инструмент для генерации форматированных Excel и PDF отчётов в один клик.',
        en: 'Web utility converting operational metrics into formatted Excel and PDF reports.',
      },
      caseStudy: {
        uz: '<p>Qo‘lda hisobot tayyorlash vaqtini qisqartiruvchi avtomatlashtirilgan Excel/PDF generator.</p>',
        ru: '<p>Автоматизированный генератор Excel и PDF отчётов, экономящий часы ручной работы.</p>',
        en: '<p>Automated Excel and PDF report generator eliminating hours of manual spreadsheet work.</p>',
      },
    },
    {
      slug: 'prototype-workspace',
      category: 'tools',
      order: 6,
      isFeatured: true,
      isPublished: true,
      techStack: ['Vibe Coding', 'React', 'UI/UX'],
      liveUrl: 'https://demo.muhammadyusuf.uz/workspace',
      githubUrl: 'https://github.com/muhammadyusuf-dev/dev-workspace',
      title: {
        uz: 'Prototip Ishchi Maydoni',
        ru: 'Рабочее пространство прототипов',
        en: 'Prototype Workspace',
      },
      shortDesc: {
        uz: "G'oyalarni qisqa vaqtda tayyor UI komponentlarga aylantiruvchi zamonaviy muhit.",
        ru: 'Современная среда для быстрого превращения продуктовых идей в готовые UI-компоненты.',
        en: 'Streamlined workspace for turning product concepts into production-ready UI blocks.',
      },
      caseStudy: {
        uz: '<p>Tezkor prototiplash va dizayn-tizim komponentlarini sinash uchun yaratilgan muhit.</p>',
        ru: '<p>Среда для быстрого прототипирования и тестирования компонентов дизайн-системы.</p>',
        en: '<p>Rapid prototyping environment built to turn concepts into reusable UI blocks.</p>',
      },
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: project,
    });
  }

  // 8. Services (6 from old portfolio)
  const existingServices = await prisma.service.count();
  if (existingServices === 0) {
    await prisma.service.createMany({
      data: [
        {
          order: 1,
          icon: 'Globe',
          title: {
            uz: 'Web-saytlar yaratish',
            ru: 'Разработка веб-сайтов',
            en: 'Website Development',
          },
          description: {
            uz: 'Korporativ saytlar, landing sahifalar va tezkor web-ilovalarni zamonaviy standartlarda ishlab chiqish.',
            ru: 'Создание корпоративных сайтов, лендингов и быстрых веб-приложений по современным стандартам.',
            en: 'Building corporate sites, landing pages, and fast web apps using modern standards.',
          },
        },
        {
          order: 2,
          icon: 'FileSpreadsheet',
          title: {
            uz: 'Word va Excel hujjatlar & hisobotlar',
            ru: 'Документы Word и Excel, отчёты',
            en: 'Word & Excel Documents & Reports',
          },
          description: {
            uz: 'Murakkab jadvallar, avtomatik formulalar, moliyaviy hisobotlar va professional Word hujjatlarini tayyorlash.',
            ru: 'Сложные таблицы, автоматические формулы, финансовые отчёты и профессиональные документы Word.',
            en: 'Complex spreadsheets, automated formulas, financial reports, and polished Word documents.',
          },
        },
        {
          order: 3,
          icon: 'Presentation',
          title: {
            uz: 'Professional taqdimotlar',
            ru: 'Профессиональные презентации',
            en: 'Professional Presentations',
          },
          description: {
            uz: "Biznes, startap va ta'lim loyihalari uchun vizual jihatdan ta'sirchan va tushunarli slaydlar yaratish.",
            ru: 'Создание визуально сильных и понятных слайдов для бизнеса, стартапов и образовательных проектов.',
            en: 'Crafting visually compelling slide decks for business, startups, and education.',
          },
        },
        {
          order: 4,
          icon: 'Bot',
          title: {
            uz: 'Telegram botlar yaratish',
            ru: 'Разработка Telegram-ботов',
            en: 'Telegram Bot Development',
          },
          description: {
            uz: 'Buyurtma qabul qilish, mijozlar bilan ishlash va jarayonlarni avtomatlashtiruvchi aqlli botlar.',
            ru: 'Умные боты для приёма заказов, работы с клиентами и автоматизации бизнес-процессов.',
            en: 'Smart bots for order intake, customer workflows, and business automation.',
          },
        },
        {
          order: 5,
          icon: 'MonitorCog',
          title: {
            uz: 'Kompyuter xizmatlari',
            ru: 'Компьютерные услуги',
            en: 'Computer Services',
          },
          description: {
            uz: "Dasturiy ta'minot sozlash, tizimlarni optimallashtirish va kundalik raqamli muammolarni hal qilish.",
            ru: 'Настройка программного обеспечения, оптимизация систем и решение повседневных цифровых задач.',
            en: 'Software setup, system optimization, and everyday digital troubleshooting.',
          },
        },
        {
          order: 6,
          icon: 'Sparkles',
          title: {
            uz: 'Boshqa raqamli yechimlar',
            ru: 'Другие цифровые решения',
            en: 'Other Digital Solutions',
          },
          description: {
            uz: 'No-code platformalar, dizayn maketlari va biznesingiz ehtiyojiga mos individual raqamli vositalar.',
            ru: 'No-code платформы, дизайн-макеты и индивидуальные цифровые инструменты под задачи бизнеса.',
            en: 'No-code platforms, UI mockups, and custom digital tools tailored to your workflow.',
          },
        },
      ],
    });
  }

  // 9. Skills (8 from old portfolio + core stack)
  const existingSkills = await prisma.skill.count();
  if (existingSkills === 0) {
    await prisma.skill.createMany({
      data: [
        { name: 'HTML', category: 'frontend', icon: 'Code2', level: 95, showInMarquee: true, order: 1 },
        { name: 'CSS', category: 'frontend', icon: 'Palette', level: 92, showInMarquee: true, order: 2 },
        { name: 'JavaScript', category: 'frontend', icon: 'FileCode2', level: 90, showInMarquee: true, order: 3 },
        { name: 'React', category: 'frontend', icon: 'Atom', level: 88, showInMarquee: true, order: 4 },
        { name: 'Next.js', category: 'frontend', icon: 'Layers', level: 85, showInMarquee: true, order: 5 },
        { name: 'NestJS', category: 'backend', icon: 'Server', level: 82, showInMarquee: true, order: 6 },
        { name: 'Tilda', category: 'nocode', icon: 'Layout', level: 90, showInMarquee: true, order: 7 },
        { name: 'Canva', category: 'design', icon: 'Image', level: 92, showInMarquee: true, order: 8 },
        { name: 'Figma', category: 'design', icon: 'Figma', level: 86, showInMarquee: true, order: 9 },
        { name: 'Vibe Coding', category: 'ai', icon: 'Sparkles', level: 95, showInMarquee: true, order: 10 },
      ],
    });
  }

  // 10. Sample Experience (editable in Admin)
  const existingExp = await prisma.experience.count();
  if (existingExp === 0) {
    await prisma.experience.create({
      data: {
        company: 'Freelance & Digital Solutions',
        role: {
          uz: 'Frontend Developer & Telegram Bot Dasturchi',
          ru: 'Frontend Разработчик и Создатель Telegram-ботов',
          en: 'Frontend Developer & Telegram Bot Engineer',
        },
        description: {
          uz: 'Biznes va startaplar uchun zamonaviy web-saytlar, tahlil panellari, Telegram mini-do‘konlar va avtomatlashtirilgan hisobot tizimlarini ishlab chiqish.',
          ru: 'Разработка современных веб-сайтов, аналитических панелей, Telegram-магазинов и систем отчётности для бизнеса и стартапов.',
          en: 'Building modern websites, analytics dashboards, Telegram commerce bots, and automated reporting tools for businesses and startups.',
        },
        startDate: new Date('2024-01-01'),
        isCurrent: true,
        location: { uz: 'Toshkent, O‘zbekiston (Masofaviy)', ru: 'Ташкент, Узбекистан (Удалённо)', en: 'Tashkent, Uzbekistan (Remote)' },
        order: 1,
      },
    });
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
