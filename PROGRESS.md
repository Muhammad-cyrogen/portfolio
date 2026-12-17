# Loyiha Holati va Yo'riqnoma (`PROGRESS.md`)

> **Yangi chat ochilganda AI uchun yo'riqnoma:**
> 1. Ishni boshlashdan oldin albatta `TZ.md` (v1.1) va ushbu `PROGRESS.md` faylini o'qib chiq.
> 2. Hozirgi faol bosqichni ("Joriy holat" va "Keyingi aniq qadam") tekshir va shundan davom et.
> 3. Har bir muhim bosqich yoki vazifa tugaganda ushbu `PROGRESS.md` faylidagi checklist (`[ ]` -> `[x]`) va "Oxirgi o'zgarishlar" bo'limini yangilab bor.
> 4. Qat'iy qoidalar:
>    - Stek: `frontend/` (Next.js App Router + TS + Tailwind + Framer Motion + Tiptap) va `backend/` (NestJS + Prisma + PostgreSQL).
>    - 3 ta til: `uz` (asosiy/fallback), `ru`, `en`.
>    - 2 ta theme: `Light` va `Dark`, faqat CSS Custom Properties (`variables.css`) orqali.
>    - Admin panel `/admin` manzilida; ommaviy saytda `/admin` ga hech qanday tugma/havola qo'yilmaydi.
>    - Admin login: faqat parol (vaqtinchalik `admin`, `mustChangePassword: true`, bcrypt hash + HttpOnly JWT cookie + VPS CLI reset skripti).
>    - Xavfsizlik: Tiptap HTML uchun `sanitize-html`, Telegram Bot Token uchun AES-256-GCM shifrlash, xom SVG yuklash taqiqlangan, Contact -> Telegram asinxron (non-blocking) + retry.
>    - Kesh: Next.js On-Demand Revalidation (`/api/revalidate`) — Admin'da o'zgarganda sayt 1 soniyada yangilanadi.

---

## Joriy Holat

- **Faol bosqich:** **BARCHA BOSQICHLAR (0–7 / 1–8 qadamlar) 100% YAKUNLANDI ✅** — VPS Deploy'ga tayyor!
- **GitHub Repo:** `https://github.com/Muhammad-cyrogen/portfolio` (`main` branch)
- **Live Sayt (Vercel):** `https://muhammadyusuf-uz.vercel.app` (Dashboard: `https://vercel.com/m-f38e/muhammadyusuf`)
- **Live Backend API (Render):** `https://muhammadyusuf-portfolio-api.onrender.com` (`/api/health` -> `database: "connected"`)
- **Database (Supabase PostgreSQL):** `muhammadyusuf-portfolio` (`eu-central-1` Frankfurt, 17 ta jadval + Seed + barcha jadvallarda RLS yoqilgan)
- **Stitch loyiha linki:** `https://stitch.google.com/projects/10113294795755563176`
- **Oxirgi yangilanish:** 2026-12-17 17:02 (+05:00)
- **Muhim qaror (2026-12-17):** `About Me` (`#about`) va `Client Testimonials` (`#testimonials`) bo'limlari boshlang'ich holatda o'chiq (`isVisible: false`) bo'ladi va Stitch bosh sahifasida ko'rinmaydi; lekin Admin panelda mavjud bo'lib, istalgan payt bir klikda yoqish mumkin.
- **Deploy / Ishga tushirish:** `DEPLOY.md` qo'llanmasiga muvofiq VPS'da `docker compose up -d --build` va `docker compose exec backend npm run prisma:seed` bajariladi.

---

## Stitch Design System (`Emerald Obsidian Studio`)
- **Dark Mode:** Fon `#090D0C`, Surface `#060908`–`#23302D`, Primary Accent `#10B981`, Bright Accent `#34D399`, Tertiary `#4DD0E1`, Text `#E6F0EC` / `#9FB3AC`
- **Light Mode:** Fon `#F4F8F7`, Primary `#006C49`, Secondary `#406657`
- **Typography:** `Space Grotesk` (headings: 56px / 36px / 24px / 20px), `Inter` (body/UI: 13–18px), `JetBrains Mono` (code/metadata: 12–13px)
- **Layout & Craft:** `max-w-7xl` (`1280px`), `64px–96px` section rhythm, `16px` glassmorphic kartalar (`backdrop-blur-md`, `1px` border), `12px` tugma/inputlar, radial emerald glow, `150–240ms` transitions.

---

## Bosqichlar Checklist

### Phase 0: Rejalashtirish va Hujjatlashtirish
- [x] Eski sayt (`https://muhammadyusuf-portfolio-inky.vercel.app/`) tahlil qilindi
- [x] Texnologik stek, arxitektura va Admin panel talablari kelishildi
- [x] `TZ.md` yozildi va 13 ta band bo'yicha tanqidiy auditdan o'tkazilib `v1.1` ga yangilandi
- [x] `PROGRESS.md` yaratildi va yangilandi

### Phase 1: Dizayn (Stitch + MCP)
- [x] Stitch'da Design System (`Emerald Obsidian Studio` — Dark & Light 18 ta rang tokeni, Space Grotesk / Inter / JetBrains Mono) va Bosh sahifa (Desktop, 11 bo'lim) yaratildi: `https://stitch.google.com/projects/10113294795755563176`
- [x] Foydalanuvchi dizaynni ko'rib tasdiqladi (`About Me` va `Testimonials` olib tashlanishi belgilandi)
- [x] CSS variables (`frontend/src/styles/variables.css`) xaritasiga ko'chirildi va `layout.tsx` / `globals.css` ga ulandi

### Phase 2: Loyiha Skeleti va Ma'lumotlar Bazasi
- [x] Git repo (`https://github.com/Muhammad-cyrogen/portfolio`), `.gitignore`, `docker-compose.dev.yml` (PostgreSQL 16) va `.env.example` yaratildi
- [x] `backend/` (NestJS 12 + Prisma 6 + `PrismaModule`) loyihasi yaratildi va build tekshirildi
- [x] `frontend/` (Next.js 16 App Router + Tailwind v4 + TS + Stitch CSS variables + anti-FOUC theme) loyihasi yaratildi va build tekshirildi
- [x] `backend/prisma/schema.prisma` barcha 17 ta jadval yozildi va `prisma generate` muvaffaqiyatli bajarildi *(DB ishga tushganda `prisma migrate dev` qilinadi)*
- [x] `backend/prisma/seed.ts` (eski saytdagi 6 loyiha, 6 xizmat, 10 skill, ijtimoiy tarmoqlar, 9 bo'lim nomi `about`/`testimonials` `isVisible: false`, Emerald Obsidian theme + boshlang'ich `admin` paroli) yozildi

### Phase 3: Backend API (NestJS)
- [x] `auth` moduli (faqat parol, `mustChangePassword`, JWT HttpOnly cookie, refresh, rate-limit, Origin/CSRF tekshiruv, parol o'zgartirish) + `cli/reset-password.ts`
- [x] `common` utilitalar: AES-256-GCM shifrlash, `sanitize-html`, i18n `uz` fallback helper (+ Vitest unit testlar)
- [x] `revalidate` servisi (Next.js `/api/revalidate` webhook)
- [x] `media` moduli (Multer + `sharp` WebP optimizatsiya + PDF validatsiya + orphan fayllarni topish/o'chirish; xom SVG bloklangan)
- [x] `settings` (Telegram token shifrlash + maskirovka), `theme`, `sections` (matnlar + order + visibility), `hero`, `about` modullari
- [x] `projects` (Case Study + `SlugRedirect` + reorder) va `services` modullari
- [x] `experience`, `skills`, `testimonials` modullari
- [x] `blog` (`SlugRedirect` + sanitized HTML) va `cv` (download counter bilan) modullari
- [x] `contact` moduli + asinxron Telegram Bot yuborish + `resend-telegram` + `telegram/test`
- [x] `analytics` moduli (bot User-Agent filtri + 30 daqiqa deduplication + summary)
- [x] `public/bootstrap` va `projects/:slug` / `blog/:slug` (3 til fallback + `SlugRedirect` + Draft Preview)

### Phase 4: Ommaviy Sayt (`frontend/[lang]`)
- [x] `/api/revalidate` endpoint + On-Demand ISR tag caching
- [x] i18n (`uz`, `ru`, `en` + fallback) va Theme (`Light` / `Dark` CSS variables + SSR override) tizimi
- [x] Sticky Header (`SectionConfig.navLabel`), Footer, Back-to-Top (hech qanday `/admin` havolasisiz)
- [x] Hero (SSR `opacity: 1` LCP uchun, Dot-Grid + Aurora Glow, kod kartasi, CountUp statistika, CV yuklab olish) va About bo'limlari
- [x] Loyihalar bo'limi (kategoriya filtri + `layout` animatsiya) + alohida Case Study sahifasi (`/[lang]/projects/[slug]` + 301 slug redirect + Draft Preview)
- [x] Xizmatlar, Ish tajribasi (Timeline), Texnologiyalar (Infinite Marquee), Mijozlar fikrlari
- [x] Blog ro'yxati (`/[lang]/blog`) va Maqola sahifasi (`/[lang]/blog/[slug]` + 301 slug redirect + Draft Preview)
- [x] Contact bo'limi (aloqa kanallari + bog'lanish formasi + honeypot)
- [x] Framer Motion Motion Spec effektlar (`ReadingProgressBar`, `SpotlightCard`, `MagneticButton`, `ScrollReveal`, `prefers-reduced-motion`)
- [x] Dinamik SEO (`generateMetadata`, `sitemap.xml`, `robots.txt` `Disallow: /admin`)

### Phase 5: Admin Panel (`frontend/admin`)
- [x] `/admin/login` (faqat parol) + birinchi kirishda majburiy parol almashtirish banneri
- [x] Responsive Admin Layout (UZ/EN til, Light/Dark theme, Sidebar/Drawer, `noindex, nofollow`)
- [x] Umumiy Admin komponentlari (`LangTabs`, `TiptapEditor`, `MediaPicker`, `SortableList`)
- [x] Dashboard & Analytics (Recharts `AreaChart` grafiklari)
- [x] Hero & About boshqaruvi
- [x] Loyihalar (CRUD + Case Study + Draft Preview + DnD)
- [x] Xizmatlar, Tajriba, Texnologiyalar, Testimonials (CRUD + DnD)
- [x] Blog (CRUD + Tiptap + Draft Preview + Draft/Published)
- [x] CV / Rezyume menejeri (UZ/RU/EN PDF)
- [x] Xabarlar (Inbox — statuslar, Telegram holati + "Qayta yuborish", filtr, o'chirish)
- [x] Media Kutubxona (+ orphan fayllarni ko'rish va tozalash)
- [x] Bo'limlar boshqaruvi (visibility toggle + DnD + 3 tilli `navLabel`/`heading`/`subheading`)
- [x] Dizayn & Theme (4 ta Preset palitra + CSS variables muharriri + default'ga qaytarish)
- [x] Sozlamalar (SEO, ijtimoiy tarmoqlar, Telegram Bot + Test xabar, Parol o'zgartirish)

### Phase 6: Test va Optimizatsiya
- [x] `backend` (`nest build` + Vitest security/i18n/XSS/AES-256-GCM testlari 4/4) tekshirildi
- [x] `frontend` (`next build` standalone — barcha 22 ta route: Public Site + 14 Admin Panel moduli + SEO) xatosiz tekshirildi
- [x] Xavfsizlik talablari tasdiqlandi (`robots.txt` `Disallow: /admin`, `/admin` `noindex`, ommaviy saytda `/admin` havolasi yo'q, `OriginGuard` CSRF, `ThrottlerGuard`, `sanitize-html`, AES-256-GCM, SVG bloklash, `cli/reset-password.ts`)

### Phase 7: VPS Deploy Tayyorgarligi
- [x] `frontend/Dockerfile` va `backend/Dockerfile` (multi-stage slim production build)
- [x] `docker-compose.yml` (PostgreSQL 16, Backend, Frontend, Nginx, persistent volumes)
- [x] `nginx/default.conf` (bitta domen reverse proxy: `/`, `/api/*`, `/uploads/*`, gzip, Certbot ACME)
- [x] `scripts/backup.sh` (kunlik `pg_dump` + `uploads/` backup va 7 kunlik rotatsiya)
- [x] Deploy qo'llanmasi (`DEPLOY.md` — 2GB RAM/swap tavsiyasi va parol tiklash bilan)

---

## Oxirgi O'zgarishlar (Changelog)
- **2026-12-16:** Eski sayt tahlil qilindi, barcha talablar kelishildi, `TZ.md` (v1.0) va `PROGRESS.md` yaratildi.
- **2026-12-16:** `TZ.md` qattiq tanqidiy auditdan o'tkazildi va `v1.1` ga yangilandi: XSS `sanitize-html`, AES-256-GCM Telegram token shifrlash, `mustChangePassword` + CLI parol reset, On-Demand ISR (`revalidateTag`), asinxron Telegram + retry, bot-filtrlovchi Analytics, `SlugRedirect` (301), `SectionConfig` 3 tilli sarlavhalari, Draft Preview, Preset theme palitralar, orphan media cleanup, kunlik backup skripti qo'shildi.
- **2026-12-16:** Stitch'da 1-bosqich boshlandi — *Emerald Obsidian Studio* Design System (Dark `#090D0C` / `#10B981` / `#34D399`, Light `#F4F8F7` / `#006C49`) va 11 bo'limli Desktop bosh sahifa yaratildi (`https://stitch.google.com/projects/10113294795755563176`).
- **2026-12-17:** `About Me` va `Client Testimonials` bo'limlari Stitch'dan olib tashlanishi, kod/Admin panelda esa boshlang'ich holatda `isVisible: false` qilib qoldirilishi belgilandi (`TZ.md` va `PROGRESS.md` yangilandi).
- **2026-12-17:** **Phase 2 yakunlandi** — GitHub (`Muhammad-cyrogen/portfolio`) ulandi, `backend/` (NestJS + Prisma 6 + 17 ta model + to'liq `seed.ts`) va `frontend/` (Next.js + Tailwind v4 + Stitch `Emerald Obsidian Studio` `variables.css` + shriftlar + anti-FOUC theme) qurildi va builddan muvaffaqiyatli o'tdi.
- **2026-12-17:** `TZ.md` ga `5.3 Animatsiya va Vizual Effektlar (Motion Spec)` bo'limi qo'shildi (Dot-Grid + Aurora Glow, Cursor Spotlight Border, Magnetic CTA, Reading Progress Bar, Stagger/CountUp/Layout Filter/Marquee).
- **2026-12-17:** **3-qadam (Backend Core & Security) yakunlandi** — `AuthModule` (faqat parol, `HttpOnly` JWT cookie, rate-limit, `mustChangePassword`), `cli/reset-password.ts`, `OriginGuard` (CSRF), `crypto.util.ts` (AES-256-GCM), `sanitize.util.ts` (XSS), `i18n.util.ts` (`uz` fallback), `RevalidateModule`, `MediaModule` (`sharp` WebP, PDF, xom SVG bloklash, orphan cleanup) qurildi; `nest build` va Vitest (4/4 test) muvaffaqiyatli o'tdi.
- **2026-12-17:** **4-qadam (Backend CRUD, Telegram Bot, Analytics & Public API) yakunlandi** — `SettingsModule` (`TelegramService`, Theme reset, Sections reorder, Hero/About), `PortfolioModule` (`Projects` & `Blog` + `SlugRedirect`, `Services`, `Experience`, `Skills`, `Testimonials`, `CV`), `ContactModule` (honeypot + asinxron Telegram + retry), `AnalyticsModule` (bot filtri + 30 daq dedup + Recharts summary) va `PublicModule` (`bootstrap` + Draft Preview) qurildi.
- **2026-12-17:** **5-qadam (Ommaviy sayt `frontend/[lang]`) yakunlandi** — Emerald Obsidian Studio UI, 3 til (`uz/ru/en`), Light/Dark CSS variables + SSR override, Motion Spec effektlar (`ReadingProgressBar`, `SpotlightCard`, `MagneticButton`, `CountUp`, `Marquee`), Case Study, Blog, Draft Preview, Contact form, `/api/revalidate`, `robots.txt` (`Disallow: /admin`), `sitemap.xml`; `next build` (standalone) xatosiz o'tdi.
- **2026-12-17:** **6-qadam (Admin Panel `/admin`) yakunlandi** — barcha 14 ta modul (`Dashboard/Analytics`, `Hero/About`, `Projects`, `Services`, `Experience`, `Skills`, `Testimonials`, `Blog`, `CV`, `Messages`, `Media + orphans`, `Sections`, `Theme Presets`, `Settings/Telegram/Password`), `Tiptap`, `@dnd-kit`, `Recharts`, `noindex`; `next build` (22 route) 0 xato bilan o'tdi.
- **2026-12-17:** **7 va 8-qadamlar (QA + VPS Deploy) yakunlandi** — `backend/Dockerfile`, `frontend/Dockerfile`, `docker-compose.yml`, `nginx/default.conf`, `scripts/backup.sh` va `DEPLOY.md` tayyorlandi, barcha build va testlar tasdiqlandi. Loyiha 100% tayyor!
