import type { BootstrapData, SupportedLang } from './types';

function pick(map: Record<SupportedLang, string>, lang: SupportedLang) {
  return map[lang] || map.uz;
}

/**
 * Fallback data used when the backend API is unreachable (e.g. during build/preview without DB).
 * Matches backend/prisma/seed.ts so the UI always renders cleanly.
 */
export function getFallbackBootstrap(lang: SupportedLang): BootstrapData {
  return {
    lang,
    settings: {
      siteName: 'Muhammadyusuf',
      logoUrl: null,
      faviconUrl: null,
      ogImageUrl: null,
      seoTitle: pick(
        {
          uz: 'Muhammadyusuf — Frontend Developer & Raqamli Yechimlar',
          ru: 'Мухаммадюсуф — Frontend Разработчик и Цифровые Решения',
          en: 'Muhammadyusuf — Frontend Developer & Digital Solutions',
        },
        lang,
      ),
      seoDescription: pick(
        {
          uz: 'Zamonaviy web-saytlar, Telegram botlar va raqamli yechimlar yarataman.',
          ru: 'Создаю современные веб-сайты, Telegram-боты и цифровые решения.',
          en: 'I create modern websites, Telegram bots, and digital solutions.',
        },
        lang,
      ),
      footerText: pick(
        {
          uz: '© 2026 Muhammadyusuf. Barcha huquqlar himoyalangan.',
          ru: '© 2026 Muhammadyusuf. Все права защищены.',
          en: '© 2026 Muhammadyusuf. All rights reserved.',
        },
        lang,
      ),
      socialLinks: [
        { id: 'telegram', label: 'Telegram', handle: '@franklin_toga', url: 'https://t.me/franklin_toga', icon: 'Send' },
        { id: 'telegram-channel', label: 'Portfolio Kanal', handle: '@muhammadyusuf_portfolio', url: 'https://t.me/muhammadyusuf_portfolio', icon: 'Megaphone' },
        { id: 'github', label: 'GitHub', handle: '@Muhammad-cyrogen', url: 'https://github.com/Muhammad-cyrogen', icon: 'Github' },
        { id: 'linkedin', label: 'LinkedIn', handle: '/in/muhammadyusuf-abdurashidov', url: 'https://www.linkedin.com/in/muhammadyusuf-abdurashidov-622375425/', icon: 'Linkedin' },
        { id: 'email', label: 'Email', handle: 'ysysuvs6718@gmail.com', url: 'mailto:ysysuvs6718@gmail.com', icon: 'Mail' },
      ],
      uiLabels: {
        downloadCv: pick({ uz: 'CV yuklab olish', ru: 'Скачать CV', en: 'Download CV' }, lang),
        viewCaseStudy: pick({ uz: 'Batafsil', ru: 'Подробнее', en: 'Case Study' }, lang),
        liveDemo: pick({ uz: 'Jonli demo', ru: 'Демо', en: 'Live Demo' }, lang),
        sourceCode: 'GitHub',
        sendMessage: pick({ uz: 'Xabar yuborish', ru: 'Отправить сообщение', en: 'Send Message' }, lang),
        allProjects: pick({ uz: 'Barchasi', ru: 'Все', en: 'All' }, lang),
      },
    },
    theme: null,
    sections: [
      { key: 'hero', isVisible: true, order: 1, navLabel: pick({ uz: 'Bosh sahifa', ru: 'Главная', en: 'Home' }, lang), eyebrow: 'Portfolio', heading: 'Hero', subheading: '' },
      { key: 'about', isVisible: false, order: 2, navLabel: pick({ uz: 'Men haqimda', ru: 'Обо мне', en: 'About' }, lang), eyebrow: 'About', heading: 'About', subheading: '' },
      { key: 'projects', isVisible: true, order: 3, navLabel: pick({ uz: 'Loyihalar', ru: 'Проекты', en: 'Projects' }, lang), eyebrow: pick({ uz: 'Tanlangan ishlar', ru: 'Избранные работы', en: 'Selected Work' }, lang), heading: pick({ uz: 'Mening loyihalarim', ru: 'Мои проекты', en: 'My Projects' }, lang), subheading: pick({ uz: 'Real biznes vazifalari uchun yaratilgan web-ilovalar va Telegram botlar.', ru: 'Веб-приложения и Telegram-боты для реальных бизнес-задач.', en: 'Web applications and Telegram bots built for real business needs.' }, lang) },
      { key: 'services', isVisible: true, order: 4, navLabel: pick({ uz: 'Xizmatlar', ru: 'Услуги', en: 'Services' }, lang), eyebrow: pick({ uz: 'Nimalarni taklif qilaman', ru: 'Что я предлагаю', en: 'What I Offer' }, lang), heading: pick({ uz: 'Mening xizmatlarim', ru: 'Мои услуги', en: 'My Services' }, lang), subheading: pick({ uz: "G'oyadan tayyor raqamli mahsulotgacha kompleks xizmatlar.", ru: 'Комплексные услуги от идеи до готового цифрового продукта.', en: 'End-to-end digital services from concept to launch.' }, lang) },
      { key: 'experience', isVisible: true, order: 5, navLabel: pick({ uz: 'Tajriba', ru: 'Опыт', en: 'Experience' }, lang), eyebrow: pick({ uz: 'Karyera yo‘li', ru: 'Карьерный путь', en: 'Career Path' }, lang), heading: pick({ uz: 'Ish tajribam', ru: 'Опыт работы', en: 'Work Experience' }, lang), subheading: pick({ uz: 'Ishlagan joylarim va asosiy loyihaviy tajribalarim.', ru: 'Места работы и ключевой проектный опыт.', en: 'Places I have worked and key engineering milestones.' }, lang) },
      { key: 'skills', isVisible: true, order: 6, navLabel: pick({ uz: 'Texnologiyalar', ru: 'Технологии', en: 'Skills' }, lang), eyebrow: pick({ uz: 'Stek va vositalar', ru: 'Стек и инструменты', en: 'Stack & Tools' }, lang), heading: pick({ uz: 'Texnologiyalar', ru: 'Технологии', en: 'Technologies' }, lang), subheading: pick({ uz: 'Kundalik ishlab chiqishda foydalanadigan zamonaviy vositalar.', ru: 'Современные инструменты, которые я использую каждый день.', en: 'Modern tools and frameworks I work with every day.' }, lang) },
      { key: 'testimonials', isVisible: false, order: 7, navLabel: pick({ uz: 'Fikrlar', ru: 'Отзывы', en: 'Testimonials' }, lang), eyebrow: 'Testimonials', heading: 'Client Testimonials', subheading: '' },
      { key: 'blog', isVisible: true, order: 8, navLabel: pick({ uz: 'Blog', ru: 'Блог', en: 'Blog' }, lang), eyebrow: pick({ uz: 'Maqolalar', ru: 'Статьи', en: 'Articles' }, lang), heading: pick({ uz: 'So‘nggi maqolalar', ru: 'Последние статьи', en: 'Latest Articles' }, lang), subheading: pick({ uz: 'Dasturlash, dizayn va avtomatlashtirish bo‘yicha foydali yozuvlar.', ru: 'Полезные заметки о разработке, дизайне и автоматизации.', en: 'Notes on engineering, design, and automation.' }, lang) },
      { key: 'contact', isVisible: true, order: 9, navLabel: pick({ uz: 'Aloqa', ru: 'Контакты', en: 'Contact' }, lang), eyebrow: pick({ uz: 'Bog‘lanish', ru: 'Связаться', en: 'Get in Touch' }, lang), heading: pick({ uz: 'Loyihangizni muhokama qilaylik', ru: 'Обсудим ваш проект', en: "Let's discuss your project" }, lang), subheading: pick({ uz: 'Xabar qoldiring — eng qisqa vaqtda javob beraman.', ru: 'Оставьте сообщение — я отвечу в ближайшее время.', en: 'Send a message and I will get back to you shortly.' }, lang) },
    ],
    hero: {
      badge: pick({ uz: 'Frontend Developer & Raqamli Yechimlar', ru: 'Frontend Разработчик и Цифровые Решения', en: 'Frontend Developer & Digital Solutions' }, lang),
      title: pick({ uz: 'Kreativ Dasturchi va Raqamli Yechimlar', ru: 'Креативный Разработчик и Цифровые Решения', en: 'Creative Developer & Digital Solutions' }, lang),
      subtitle: pick({ uz: 'Zamonaviy web-saytlar, Telegram botlar va raqamli yechimlar yarataman.', ru: 'Создаю современные веб-сайты, Telegram-боты и цифровые решения.', en: 'I create modern websites, Telegram bots, and digital solutions.' }, lang),
      codeCard: {
        filename: 'portfolio.config.js',
        name: 'Muhammadyusuf',
        role: 'Frontend Developer',
        stack: ['React', 'Next.js', 'NestJS', 'Figma'],
        focus: 'Digital Solutions',
      },
      stats: [
        { value: '15+', label: pick({ uz: 'Loyihalar', ru: 'Проектов', en: 'Projects' }, lang) },
        { value: '8+', label: pick({ uz: 'Vositalar', ru: 'Инструментов', en: 'Tools' }, lang) },
        { value: '3', label: pick({ uz: 'Tillar', ru: 'Языка', en: 'Languages' }, lang) },
      ],
      ctaPrimary: pick({ uz: "Loyihalarni ko'rish", ru: 'Смотреть проекты', en: 'View Projects' }, lang),
      ctaSecondary: pick({ uz: "Bog'lanish", ru: 'Связаться', en: 'Contact Me' }, lang),
    },
    about: null,
    projects: [
      { id: '1', slug: 'fintech-analytics-dashboard', title: pick({ uz: 'FinTech Tahlil Paneli', ru: 'FinTech Панель Аналитики', en: 'FinTech Analytics Dashboard' }, lang), shortDesc: pick({ uz: 'Daromad, xarajat va pul oqimini real vaqtda kuzatish uchun zamonaviy web-panel.', ru: 'Современная веб-панель для отслеживания доходов, расходов и денежного потока.', en: 'Modern web dashboard for tracking revenue, expenses, and cashflow in real time.' }, lang), coverImage: null, gallery: [], techStack: ['React', 'CSS3', 'Chart.js'], category: 'web', liveUrl: 'https://demo.muhammadyusuf.uz/fintech', githubUrl: 'https://github.com/muhammadyusuf-dev/fintech-pulse', isFeatured: true, isPublished: true, viewsCount: 0, order: 1, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: '2', slug: 'telegram-mini-store-bot', title: pick({ uz: "Telegram Mini-Do'kon", ru: 'Telegram Мини-Магазин Бот', en: 'Telegram Mini-Store Bot' }, lang), shortDesc: pick({ uz: 'Katalog, savatcha va tezkor buyurtma qabul qilish tizimiga ega Telegram savdo boti.', ru: 'Торговый Telegram-бот с интерактивным каталогом, корзиной и заказами.', en: 'Automated Telegram commerce bot with interactive catalog, cart, and order tracking.' }, lang), coverImage: null, gallery: [], techStack: ['Telegram API', 'JavaScript', 'Node.js'], category: 'telegram', liveUrl: 'https://t.me/muhammadyusuf_shop_bot', githubUrl: 'https://github.com/muhammadyusuf-dev/tg-mini-shop', isFeatured: true, isPublished: true, viewsCount: 0, order: 2, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: '3', slug: 'eduflow-learning-portal', title: pick({ uz: "EduFlow Ta'lim Portali", ru: 'Образовательный портал EduFlow', en: 'EduFlow Learning Portal' }, lang), shortDesc: pick({ uz: "O'quvchilar reytingi, video darslar va test natijalarini boshqaruvchi interaktiv portal.", ru: 'Интерактивный портал для управления видеоуроками, тестами и прогрессом.', en: 'Interactive student portal for managing video lessons, quizzes, and progress metrics.' }, lang), coverImage: null, gallery: [], techStack: ['React', 'CSS3', 'REST API'], category: 'web', liveUrl: 'https://demo.muhammadyusuf.uz/edu', githubUrl: 'https://github.com/muhammadyusuf-dev/eduflow-portal', isFeatured: true, isPublished: true, viewsCount: 0, order: 3, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: '4', slug: 'studio-landing-page', title: pick({ uz: 'Studiya Landing Sayti', ru: 'Лендинг для Студии', en: 'Studio Landing Page' }, lang), shortDesc: pick({ uz: 'Yuqori konversiyali, animatsiyali va barcha qurilmalarga mos korporativ web-sayt.', ru: 'Корпоративный лендинг с высокой конверсией и адаптивной вёрсткой.', en: 'High-converting corporate landing page with fluid motion and responsive layout.' }, lang), coverImage: null, gallery: [], techStack: ['HTML', 'CSS', 'Figma'], category: 'web', liveUrl: 'https://demo.muhammadyusuf.uz/studio', githubUrl: 'https://github.com/muhammadyusuf-dev/emerald-studio', isFeatured: true, isPublished: true, viewsCount: 0, order: 4, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: '5', slug: 'automated-reporting-suite', title: pick({ uz: 'Hisobotlar Tizimi', ru: 'Система Автоматических Отчётов', en: 'Automated Reporting Suite' }, lang), shortDesc: pick({ uz: "Moliyaviy ma'lumotlarni bir klikda Excel va PDF hisobotlarga aylantiruvchi web-vosita.", ru: 'Веб-инструмент для генерации форматированных Excel и PDF отчётов.', en: 'Web utility converting operational metrics into formatted Excel and PDF reports.' }, lang), coverImage: null, gallery: [], techStack: ['JavaScript', 'ExcelJS', 'HTML'], category: 'tools', liveUrl: 'https://demo.muhammadyusuf.uz/reports', githubUrl: 'https://github.com/muhammadyusuf-dev/excel-reporter', isFeatured: true, isPublished: true, viewsCount: 0, order: 5, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: '6', slug: 'prototype-workspace', title: pick({ uz: 'Prototip Ishchi Maydoni', ru: 'Рабочее пространство прототипов', en: 'Prototype Workspace' }, lang), shortDesc: pick({ uz: "G'oyalarni qisqa vaqtda tayyor UI komponentlarga aylantiruvchi zamonaviy muhit.", ru: 'Современная среда для быстрого превращения идей в UI-компоненты.', en: 'Streamlined workspace for turning product concepts into production-ready UI blocks.' }, lang), coverImage: null, gallery: [], techStack: ['Vibe Coding', 'React', 'UI/UX'], category: 'tools', liveUrl: 'https://demo.muhammadyusuf.uz/workspace', githubUrl: 'https://github.com/muhammadyusuf-dev/dev-workspace', isFeatured: true, isPublished: true, viewsCount: 0, order: 6, createdAt: '2026-01-01T00:00:00.000Z' },
    ],
    services: [
      { id: 's1', order: 1, icon: 'Globe', title: pick({ uz: 'Web-saytlar yaratish', ru: 'Разработка веб-сайтов', en: 'Website Development' }, lang), description: pick({ uz: 'Korporativ saytlar, landing sahifalar va tezkor web-ilovalarni zamonaviy standartlarda ishlab chiqish.', ru: 'Создание корпоративных сайтов, лендингов и быстрых веб-приложений.', en: 'Building corporate sites, landing pages, and fast web apps using modern standards.' }, lang) },
      { id: 's2', order: 2, icon: 'FileSpreadsheet', title: pick({ uz: 'Word va Excel hujjatlar & hisobotlar', ru: 'Документы Word и Excel, отчёты', en: 'Word & Excel Documents & Reports' }, lang), description: pick({ uz: 'Murakkab jadvallar, avtomatik formulalar va moliyaviy hisobotlar tayyorlash.', ru: 'Сложные таблицы, автоматические формулы и финансовые отчёты.', en: 'Complex spreadsheets, automated formulas, and polished business reports.' }, lang) },
      { id: 's3', order: 3, icon: 'Presentation', title: pick({ uz: 'Professional taqdimotlar', ru: 'Профессиональные презентации', en: 'Professional Presentations' }, lang), description: pick({ uz: "Biznes, startap va ta'lim loyihalari uchun vizual ta'sirchan slaydlar yaratish.", ru: 'Создание визуально сильных слайдов для бизнеса и стартапов.', en: 'Crafting visually compelling slide decks for business, startups, and education.' }, lang) },
      { id: 's4', order: 4, icon: 'Bot', title: pick({ uz: 'Telegram botlar yaratish', ru: 'Разработка Telegram-ботов', en: 'Telegram Bot Development' }, lang), description: pick({ uz: 'Buyurtma qabul qilish va biznes jarayonlarini avtomatlashtiruvchi aqlli botlar.', ru: 'Умные боты для приёма заказов и автоматизации бизнес-процессов.', en: 'Smart bots for order intake, customer workflows, and business automation.' }, lang) },
      { id: 's5', order: 5, icon: 'MonitorCog', title: pick({ uz: 'Kompyuter xizmatlari', ru: 'Компьютерные услуги', en: 'Computer Services' }, lang), description: pick({ uz: "Dasturiy ta'minot sozlash, tizimlarni optimallashtirish va texnik yordam.", ru: 'Настройка ПО, оптимизация систем и решение цифровых задач.', en: 'Software setup, system optimization, and everyday digital troubleshooting.' }, lang) },
      { id: 's6', order: 6, icon: 'Sparkles', title: pick({ uz: 'Boshqa raqamli yechimlar', ru: 'Другие цифровые решения', en: 'Other Digital Solutions' }, lang), description: pick({ uz: 'No-code platformalar, dizayn maketlari va individual raqamli vositalar.', ru: 'No-code платформы, дизайн-макеты и индивидуальные инструменты.', en: 'No-code platforms, UI mockups, and custom digital tools tailored to your workflow.' }, lang) },
    ],
    experience: [
      { id: 'e1', order: 1, company: 'Freelance & Digital Solutions', role: pick({ uz: 'Frontend Developer & Telegram Bot Dasturchi', ru: 'Frontend Разработчик и Создатель Telegram-ботов', en: 'Frontend Developer & Telegram Bot Engineer' }, lang), description: pick({ uz: 'Biznes va startaplar uchun zamonaviy web-saytlar, tahlil panellari, Telegram mini-do‘konlar va avtomatlashtirilgan hisobot tizimlarini ishlab chiqish.', ru: 'Разработка современных веб-сайтов, аналитических панелей, Telegram-магазинов и систем отчётности.', en: 'Building modern websites, analytics dashboards, Telegram commerce bots, and automated reporting tools.' }, lang), startDate: '2024-01-01T00:00:00.000Z', endDate: null, isCurrent: true, location: pick({ uz: 'Toshkent, O‘zbekiston (Masofaviy)', ru: 'Ташкент, Узбекистан (Удалённо)', en: 'Tashkent, Uzbekistan (Remote)' }, lang) },
    ],
    skills: [
      { id: 'sk1', name: 'HTML', category: 'frontend', icon: 'Code2', level: 95, showInMarquee: true, order: 1 },
      { id: 'sk2', name: 'CSS', category: 'frontend', icon: 'Palette', level: 92, showInMarquee: true, order: 2 },
      { id: 'sk3', name: 'JavaScript', category: 'frontend', icon: 'FileCode2', level: 90, showInMarquee: true, order: 3 },
      { id: 'sk4', name: 'React', category: 'frontend', icon: 'Atom', level: 88, showInMarquee: true, order: 4 },
      { id: 'sk5', name: 'Next.js', category: 'frontend', icon: 'Layers', level: 85, showInMarquee: true, order: 5 },
      { id: 'sk6', name: 'NestJS', category: 'backend', icon: 'Server', level: 82, showInMarquee: true, order: 6 },
      { id: 'sk7', name: 'Tilda', category: 'nocode', icon: 'Layout', level: 90, showInMarquee: true, order: 7 },
      { id: 'sk8', name: 'Canva', category: 'design', icon: 'Image', level: 92, showInMarquee: true, order: 8 },
      { id: 'sk9', name: 'Figma', category: 'design', icon: 'Figma', level: 86, showInMarquee: true, order: 9 },
      { id: 'sk10', name: 'Vibe Coding', category: 'ai', icon: 'Sparkles', level: 95, showInMarquee: true, order: 10 },
    ],
    testimonials: [],
    latestPosts: [],
    cvs: [],
  };
}
