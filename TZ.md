# Texnik Topshiriq (TZ) — Muhammadyusuf Portfolio Sayti

> **Versiya:** 1.1 (Tanqidiy audit natijalari kiritilgan)  
> **Sana:** 2026-12-16  
> **Egasi:** Muhammadyusuf Abdurashidov  
> **Maqsad:** Eski portfolio saytini (`https://muhammadyusuf-portfolio-inky.vercel.app/`) asos qilib olgan holda, 0 dan zamonaviy, kreativ animatsiyali, 3 tilli, 2 theme'li, xavfsiz va **100% Admin paneldan boshqariladigan** full-stack portfolio platformasini yaratish.

---

## 1. Loyiha Umumiy Ma'lumoti

### 1.1 Asosiy talablar
- **To'liq dinamik boshqaruv:** Saytdagi deyarli barcha ma'lumotlar — kontent, bo'lim sarlavhalari/menyu nomlari, rasmlar, loyihalar, xizmatlar, tajriba, texnologiyalar, blog, testimonials, CV fayllar, ijtimoiy tarmoqlar, bo'limlar ko'rinishi, SEO va asosiy ranglar — **Admin panel** orqali kodga tegmasdan boshqariladi.
- **Ko'p tillilik (i18n):** 3 ta til — **O'zbek (`uz` — asosiy)**, **Rus (`ru`)**, **Ingliz (`en`)**. Admin panelda biror til bo'sh qoldirilsa, ommaviy sayt avtomatik ravishda `uz` (fallback) matnini ko'rsatadi.
- **2 ta Theme:** **Light** va **Dark** rejimlar, to'liq **CSS Custom Properties (CSS variables)** orqali ishlaydi (FOUC'siz, `localStorage` + tizim sozlamasi bilan).
- **Dizayn uslubi:** Kreativ va boy animatsiyali zamonaviy UI. Dizayn **Stitch**'da tayyorlanib, **MCP** orqali loyihaga ulanadi.
- **Yashirin Admin panel:** `<domain>/admin` manzili orqali kiriladi. Ommaviy saytda `/admin` ga olib boruvchi hech qanday tugma yoki havola bo'lmaydi (`robots.txt` va `noindex` bilan yopiladi).
- **Bog'lanish tizimi:** Contact formadan yuborilgan xabarlar avval **PostgreSQL (Admin panel)** ga saqlanadi, so'ng **asinxron (non-blocking)** tarzda **Telegram Bot** orqali egasiga yuboriladi.

### 1.2 Eski saytdan ko'chiriladigan boshlang'ich kontent (Seed Data)
Loyiha ishga tushirilganda bo'sh turmasligi uchun eski saytdagi ma'lumotlar Prisma seed orqali boshlang'ich baza sifatida kiritiladi (keyin Admin paneldan istalgancha o'zgartiriladi):
- **Ism / Rol:** Muhammadyusuf Abdurashidov — Frontend Developer & Digital Solutions
- **Hero statistika:** `15+` Loyihalar, `8+` Vositalar, `3` Tillar + `portfolio.config.js` kod kartasi
- **Loyihalar (6 ta):** FinTech Tahlil Paneli, Telegram Mini-Do'kon, EduFlow Ta'lim Portali, Studiya Landing Sayti, Hisobotlar Tizimi, Prototip Ishchi Maydoni
- **Texnologiyalar (8 ta):** HTML, CSS, JavaScript, React, Tilda, Canva, Figma, Vibe Coding
- **Xizmatlar (6 ta):** Web-saytlar yaratish, Word va Excel hujjatlar & hisobotlar, Professional taqdimotlar, Telegram botlar yaratish, Kompyuter xizmatlari, Boshqa raqamli yechimlar
- **Ijtimoiy tarmoqlar / Aloqa:** Telegram (`@franklin_toga`), Portfolio kanal (`@muhammadyusuf_portfolio`), GitHub (`@Muhammad-cyrogen`), LinkedIn (`/in/muhammadyusuf-abdurashidov-622375425/`), Email (`ysysuvs6718@gmail.com`)

---

## 2. Texnologik Stek

### 2.1 Frontend (`frontend/`)
- **Framework:** Next.js 15+ (App Router, React 19, TypeScript)
- **Kesh va Yangilanish:** Next.js `fetch` tag caching + **On-Demand Revalidation (`/api/revalidate`)** — Admin panelda ma'lumot saqlangan zahoti NestJS webhook orqali tegishli kesh tagini yangilaydi (ham tezkor, ham 1 soniyada jonli yangilanish).
- **Styling:** Tailwind CSS v4 + CSS Custom Properties (`variables.css`)
- **Animatsiyalar:** Framer Motion (GPU-accelerated `transform`/`opacity`, scroll reveal, page transitions, `prefers-reduced-motion` va mobil qurilmalarda og'ir effektlarni avtomatik o'chirish)
- **Rich Text Editor (Admin):** Tiptap (sarlavhalar, ro'yxatlar, rasm, kod bloklari, linklar — Case Study va Blog uchun) + **Draft Preview** rejimi
- **Drag & Drop (Admin):** `@dnd-kit/core` + `@dnd-kit/sortable`
- **Formalar va Validatsiya:** React Hook Form + Zod
- **Grafiklar (Analytics):** Recharts
- **Ikonkalar:** Lucide React + Media kutubxonadan `PNG/WebP` ikonka tanlash
- **HTTP Client / State:** TanStack Query (Admin panel uchun) + Native `fetch` (SSR/ISR ommaviy sahifalar uchun)

### 2.2 Backend (`backend/`)
- **Framework:** NestJS (TypeScript, Modular Architecture)
- **ORM & DB:** Prisma ORM + PostgreSQL 16
- **API Hujjatlari:** Swagger / OpenAPI (`/api/docs` — faqat development rejimida ochiq, production'da o'chiriladi)
- **Validatsiya:** `class-validator` + `class-transformer`
- **Auth & Xavfsizlik:**
  - `bcrypt` (parolni hash qilish)
  - `@nestjs/jwt` (Access 15 daq + Refresh 7 kun tokenlar, `HttpOnly`, `Secure`, `SameSite=Lax` cookie)
  - CSRF himoya: Nginx orqali bitta domen (`/api/*` -> NestJS) + `Origin`/`Referer` tekshiruvi
  - `@nestjs/throttler` (login va contact form uchun rate-limiting / brute-force himoya)
  - `sanitize-html` (Tiptap HTML kontentini bazaga yozishdan oldin XSS'dan tozalash)
  - **AES-256-GCM encryption** (Telegram Bot Token bazada `.env` dagi `ENCRYPTION_KEY` bilan shifrlanib saqlanadi)
  - `helmet` + CORS sozlamalari
- **Media & Fayl ishlov berish:** Multer + `sharp` (rasmlarni avtomatik WebP formatga o'tkazish va siqish) + PDF validatsiya (CV uchun). **Xavfsizlik:** Xom SVG yuklash taqiqlanadi (Stored XSS oldini olish uchun faqat `PNG/JPG/WebP` + `Lucide` nomlari, yoki qattiq SVG sanitizer).
- **Telegram integratsiya:** Telegram Bot API — asinxron yuborish, xato bo'lsa `telegramSent: false` saqlanadi va Admin Inbox'da **"Qayta yuborish"** tugmasi ishlaydi.

### 2.3 Infratuzilma va Deploy (VPS)
- **Minimal VPS talabi:** Kamida **2GB RAM** (yoki 2GB swap), 20GB SSD, Docker + Docker Compose.
- **Konteynerlash:** Docker + Docker Compose (`postgres`, `backend`, `frontend`, `nginx`) — multi-stage slim build.
- **Reverse Proxy & SSL:** Nginx + Certbot (Let's Encrypt HTTPS). Bitta domen orqali: `/` -> Next.js, `/api/*` -> NestJS, `/uploads/*` -> keshlangan static volume.
- **Fayl saqlash:** Docker persistent volume (`uploads/`).
- **Zaxira nusxa (Backup):** Kunlik avtomatik `pg_dump` + `uploads/` arxivlash skripti (`scripts/backup.sh`, cron orqali) — zaxirani serverda rotatsiya (oxirgi 7 kun) qilish va ixtiyoriy Telegram/tashqi saqlashga yuborish.

---

## 3. Loyiha Papka Strukturasi

```text
portfolio sayt/
├── TZ.md                         # To'liq texnik topshiriq (v1.1)
├── PROGRESS.md                   # Loyiha holati va yangi chat uchun yo'riqnoma
├── DEPLOY.md                     # VPS deploy, SSL va backup qo'llanmasi
├── docker-compose.yml            # Production Docker Compose (VPS)
├── docker-compose.dev.yml        # Lokal development (PostgreSQL)
├── .env.example                  # Muhit o'zgaruvchilari namunasi
├── scripts/
│   └── backup.sh                 # Kunlik PostgreSQL + uploads backup skripti
├── nginx/
│   └── default.conf              # Nginx reverse proxy (frontend, /api, /uploads)
├── frontend/                     # Next.js (App Router) — Ommaviy sayt + /admin
│   ├── src/
│   │   ├── app/
│   │   │   ├── api/revalidate/route.ts  # On-Demand ISR webhook endpoint
│   │   │   ├── [lang]/           # Ommaviy sayt (uz, ru, en)
│   │   │   │   ├── page.tsx      # Bosh sahifa (barcha bo'limlar)
│   │   │   │   ├── projects/
│   │   │   │   │   └── [slug]/page.tsx  # Loyiha Case Study sahifasi (+ Draft Preview)
│   │   │   │   └── blog/
│   │   │   │       ├── page.tsx         # Blog ro'yxati
│   │   │   │       └── [slug]/page.tsx  # Maqola sahifasi (+ Draft Preview)
│   │   │   └── admin/            # Yashirin Admin panel
│   │   │       ├── login/page.tsx
│   │   │       └── (dashboard)/
│   │   │           ├── page.tsx         # Dashboard & Analytics
│   │   │           ├── hero-about/      # Hero, statistika, About
│   │   │           ├── projects/        # Loyihalar CRUD + Case Study
│   │   │           ├── services/        # Xizmatlar CRUD
│   │   │           ├── experience/      # Ish tajribasi CRUD
│   │   │           ├── skills/          # Texnologiyalar CRUD
│   │   │           ├── testimonials/    # Mijoz fikrlari CRUD
│   │   │           ├── blog/            # Blog CRUD
│   │   │           ├── cv/              # CV PDF menejeri
│   │   │           ├── messages/        # Contact xabarlar (Inbox + Telegram Retry)
│   │   │           ├── media/           # Media kutubxona (+ orphan fayllarni tozalash)
│   │   │           ├── sections/        # Bo'limlarni yoqish/o'chirish, nomlash va tartiblash
│   │   │           ├── theme/           # CSS variables & preset palitralar
│   │   │           └── settings/        # SEO, ijtimoiy tarmoqlar, Telegram Bot, Parol
│   │   ├── components/
│   │   │   ├── public/           # Ommaviy sayt komponentlari
│   │   │   ├── admin/            # Admin panel komponentlari (Tiptap, DnD, LangTabs)
│   │   │   └── ui/               # Umumiy UI primitivlar
│   │   ├── styles/
│   │   │   └── variables.css     # Light/Dark CSS variables (Stitch tokenlari)
│   │   └── lib/                  # API client, i18n helper, theme helper
│   └── Dockerfile
└── backend/                      # NestJS + Prisma + PostgreSQL
    ├── prisma/
    │   ├── schema.prisma         # Baza sxemasi
    │   └── seed.ts               # Boshlang'ich ma'lumotlar (eski sayt + admin parol)
    ├── src/
    │   ├── cli/
    │   │   └── reset-password.ts # Parol unutilganda VPS'dan tiklash CLI skripti
    │   ├── modules/
    │   │   ├── auth/             # Parol orqali login, mustChangePassword, JWT cookie
    │   │   ├── settings/         # SiteSettings, Hero, About, Theme, Sections, Telegram
    │   │   ├── projects/         # Loyihalar & Case Study (+ slug redirect)
    │   │   ├── services/         # Xizmatlar
    │   │   ├── experience/       # Ish tajribasi
    │   │   ├── skills/           # Texnologiyalar
    │   │   ├── testimonials/     # Mijoz fikrlari
    │   │   ├── blog/             # Blog maqolalari (+ slug redirect)
    │   │   ├── cv/               # CV yuklash / yuklab olish
    │   │   ├── contact/          # Xabar qabul qilish + asinxron Telegram Bot
    │   │   ├── media/            # Rasm (WebP), PDF yuklash + orphan cleanup
    │   │   ├── analytics/        # Bot-filtrlovchi, deduplicated statistika
    │   │   ├── revalidate/       # Next.js on-demand kesh yangilash servisi
    │   │   └── public/           # Bosh sahifa uchun bitta optimallashtirilgan bootstrap API
    │   └── common/               # Guards, crypto (AES-256-GCM), sanitize-html, i18n fallback
    └── Dockerfile
```

---

## 4. Ommaviy Sayt Strukturasi (Public Site)

Sayt 3 ta tilda (`/uz`, `/ru`, `/en`) ishlaydi. Root `/` avtomatik foydalanuvchi tili yoki `uz` ga yo'naltiriladi.

### 4.1 Navigatsiya (Sticky Header)
- **Chap:** Brend logotipi va nomi (Admin paneldan o'zgaradi)
- **Markaz:** Bo'limlarga havolalar (faqat Admin panelda "yoqilgan" bo'limlar va ularning `navLabel` matnlari ko'rinadi)
- **O'ng:** `UZ | RU | EN` til almashtirgich + `Light / Dark` theme tugmasi + (ixtiyoriy) CV yuklab olish tugmasi
- **Qat'iy qoida:** Header, Footer yoki sahifaning hech bir joyida `/admin` ga olib boruvchi tugma bo'lmaydi.

### 4.2 Bosh sahifa bo'limlari (tartibi, ko'rinishi va sarlavhalari Admin paneldan boshqariladi)
1. **Hero (`#home`):**
   - Rol badge, asosiy sarlavha (H1), qisqa bio/tagline
   - CTA tugmalar (`Loyihalarni ko'rish`, `Bog'lanish`, `CV yuklab olish`)
   - Interaktiv `portfolio.config.js` kod kartasi (ma'lumotlari Admin paneldan o'zgaradi)
   - Statistika kartalari (`15+ Loyihalar`, `8+ Vositalar`, `3 Tillar` — soni va matni Admin paneldan boshqariladi)
   - **Performance (LCP):** Hero asosiy matnlari SSR'da darhol `opacity: 1` bo'lib render qilinadi (animatsiya kutib turmaydi).
2. **Men haqimda (`#about` — boshlang'ich holatda o'chiq, `isVisible: false`):**
   - Admin paneldan yoqilganda ko'rinadi: profil rasmi, batafsil bio, asosiy yo'nalishlar/afzalliklar
3. **Loyihalar (`#projects`):**
   - Kategoriya/texnologiya bo'yicha filtrlash
   - Loyiha kartalari (muqova rasmi, nomi, qisqa tavsif, texnologiya teglari, Live Demo, GitHub, **"Batafsil / Case Study"** tugmasi)
   - Alohida **Case Study sahifasi (`/[lang]/projects/[slug]`):** to'liq tavsif (sanitized Tiptap HTML), rasmlar galereyasi, rolim, muammo va yechim, ishlatilgan texnologiyalar, Live/GitHub tugmalari, ko'rishlar soni
4. **Xizmatlar (`#services`):**
   - Ikonka, sarlavha, tavsif va (ixtiyoriy) narx/muddat belgisi bo'lgan kartalar
5. **Ish tajribasi (`#experience`):**
   - Interaktiv vertical timeline: kompaniya nomi, lavozim, ish davri (`2024 — Hozirgi vaqt`), joylashuv, bajarilgan ishlar tavsifi
6. **Texnologiyalar / Skills (`#skills`):**
   - Infinite marquee va/yoki kategoriyalangan grid (Frontend, Backend, Dizayn, No-Code/AI vositalar)
7. **Mijozlar fikrlari (`#testimonials` — boshlang'ich holatda o'chiq, `isVisible: false`):**
   - Admin paneldan yoqilganda ko'rinadi: mijoz ismi, lavozimi/kompaniyasi, avatari, yulduzcha reytingi, fikr matni
8. **Blog / So'nggi maqolalar (`#blog`):**
   - Bosh sahifada oxirgi 3 ta maqola + "Barcha maqolalar" (`/[lang]/blog`)
   - Alohida maqola sahifasi (`/[lang]/blog/[slug]`): muqova rasmi, teglar, o'qish vaqti, ko'rishlar soni, sanitized Tiptap kontent (kod highlight bilan), ulashish tugmalari
9. **Bog'lanish (`#contact`):**
   - Chap tarafda tezkor aloqa kanallari (Telegram, Kanal, GitHub, LinkedIn, Email — Admin paneldan boshqariladi)
   - O'ng tarafda **Bog'lanish formasi:** Ism, Email yoki Telegram username, Mavzu/Xizmat turi, Xabar matni + anti-spam (honeypot + rate limit)
   - Yuborilganda: PostgreSQL'ga saqlanadi va asinxron ravishda Telegram Bot orqali darhol bildirishnoma ketadi
10. **Footer & Back-to-Top:**
    - Logo, navigatsiya, ijtimoiy tarmoqlar, mualliflik huquqi matni (Admin paneldan), yuqoriga qaytish tugmasi

---

## 5. Dizayn Tizimi, Theme (CSS Variables) va Stitch MCP

### 5.1 CSS Variables arxitekturasi
Barcha ranglar, shriftlar, radiuslar va soyalar `frontend/src/styles/variables.css` faylida markazlashtiriladi:
```css
:root {
  --bg-primary: ...;
  --bg-secondary: ...;
  --bg-card: ...;
  --text-primary: ...;
  --text-secondary: ...;
  --accent-primary: ...;
  --accent-secondary: ...;
  --border-color: ...;
  --shadow-card: ...;
  --radius-md: ...;
  --radius-lg: ...;
}

[data-theme="dark"] {
  --bg-primary: ...;
  /* ... */
}
```
- **Admin paneldan ranglarni xavfsiz boshqarish:** Admin paneldagi "Dizayn & Theme" bo'limida tayyor **Preset palitralar** + asosiy `Light` va `Dark` rang tokenlarini o'zgartirish, **jonli preview** va kontrast ogohlantirishi bo'ladi. Next.js SSR bosqichida bu tokenlarni `<style id="custom-theme-vars">` ichida render qiladi (FOUC yo'q).
- **Default'ga qaytarish:** Bir klik bilan Stitch'dagi asl ranglarga qaytish tugmasi bo'ladi.

### 5.2 Stitch + MCP integratsiya jarayoni
1. Ushbu TZ kelishilgach, dizayn **Stitch**'da tayyorlanadi (bosh sahifa, Case Study, Blog, Light & Dark variantlar).
2. Stitch MCP ulangach, dizayndagi layout, typography, spacing va rang tokenlari to'g'ridan-to'g'ri `variables.css` va `frontend/src/components/public/` komponentlariga ko'chiriladi.
3. Kreativ animatsiyalar Framer Motion va CSS orqali qo'shiladi; mobil qurilmalarda og'ir mouse/hover effektlari avtomatik o'chiriladi.

### 5.3 Animatsiya va Vizual Effektlar (Motion Spec)
- **Qo'shiladigan premium effektlar (60fps, GPU-accelerated):**
  - **Dot-Grid + Emerald Aurora Glow:** Hero va Contact fonida nozik nafas oluvchi radial nur.
  - **Cursor Spotlight Border:** Loyiha va xizmat kartalari ustidan sichqoncha o'tganda `1px` emerald border glow ergashib yuradi (faqat desktop).
  - **Magnetic CTA tugmalar:** Hero'dagi asosiy tugmalar sichqonchaga 3–4px yumshoq tortiladi (faqat desktop).
  - **Top Reading Progress Bar:** Sahifa tepasida 2px emerald scroll progress chizig'i (ayniqsa Case Study va Blog uchun).
  - **Scroll-Reveal Stagger & CountUp:** Bo'limlar va kartalar birin-ketin chiqishi, Hero statistika raqamlari (`15+`, `8+`, `3`) uchun CountUp.
  - **Layout Filter & Infinite Marquee:** Loyiha kategoriyasi almashtirilganda Framer Motion `layout` qayta joylashuvi; texnologiyalar uchun uzluksiz marquee (hover'da pauza).
  - **Header Active Indicator & Smooth Theme:** Header'da faol bo'lim chizig'i (`layoutId`) va Light/Dark ranglarining `240ms` silliq almashishi.
- **Qat'iyan cheklanganlar:** Custom kursor, og'ir 3D/WebGL particles va scroll-jacking ishlatilmaydi (`prefers-reduced-motion` har doim hurmat qilinadi).

---

## 6. Admin Panel Strukturasi (`/admin`)

### 6.1 Kirish va Xavfsizlik
- **URL:** `/admin` (saytda havola yo'q, `robots.txt` da `Disallow: /admin`, `<meta name="robots" content="noindex, nofollow" />`)
- **Kirish usuli:** Faqat **parol** orqali.
  - Boshlang'ich vaqtinchalik parol: `admin` (`bcrypt` hash + `mustChangePassword: true`).
  - **Birinchi kirish himoyasi:** `mustChangePassword: true` bo'lganda Admin panel foydalanuvchidan darhol yangi kuchli parol (kamida 8 belgi) o'rnatishni talab qiladi.
  - **Parolni tiklash (Recovery):** Parol unutilsa, VPS terminalidan `docker compose exec backend npm run admin:reset-password` orqali yangi parol o'rnatiladi.
  - **Brute-force himoya:** 15 daqiqada 5 ta noto'g'ri urinishdan keyin IP vaqtincha bloklanadi.
  - **Sessiya:** JWT Access (15 daq) + Refresh (7 kun) tokenlar `HttpOnly`, `Secure`, `SameSite=Lax` cookie'da saqlanadi.

### 6.2 Umumiy UX qoidalari
- **Interfeys tili:** O'zbekcha (va Inglizchaga almashtirish tugmasi).
- **Theme va Responsive:** Light/Dark rejim + mobil telefon, planshet va desktopga to'liq mos sidebar/drawer navigatsiya.
- **Ko'p tilli formalar (`UZ | RU | EN` tablari):** Har bir kontent formasida 3 ta til tabi bo'ladi. `UZ` to'ldirilishi yetarli — `RU` yoki `EN` bo'sh qolsa, sayt avtomatik `UZ` matnini ko'rsatadi (fallback).
- **Tartiblash:** Loyihalar, xizmatlar, tajriba, texnologiyalar, testimonials va bosh sahifa bo'limlari **drag-and-drop** orqali tartiblanadi.
- **Draft Preview:** Loyiha (Case Study) va Blog maqolalarini chop etmasdan oldin ommaviy dizaynda ko'rib tekshirish (`Preview` tugmasi).
- **Slug himoyasi:** Nashr qilingan loyiha/blog `slug`i o'zgartirilganda ogohlantirish chiqadi va eski slug `SlugRedirect` jadvaliga saqlanib, 301 redirect qilinadi (eski linklar sinmaydi).

### 6.3 Admin Panel Bo'limlari (14 ta modul)

| # | Bo'lim | Imkoniyatlar |
|---|---|---|
| 1 | **Dashboard & Analytics** | Botlardan tozalangan tashriflar, bugungi/haftalik/oylik grafiklar, eng ko'p ko'rilgan loyihalar va maqolalar, CV yuklab olishlar soni, o'qilmagan xabarlar soni |
| 2 | **Hero & Men haqimda** | Hero sarlavha, tagline, rol badge, CTA matnlari, `portfolio.config.js` kod kartasi, statistika kartalari (CRUD), About matni, profil rasmi |
| 3 | **Loyihalar (Projects)** | CRUD, 3 tilli maydonlar, Tiptap Case Study muharriri, **Draft Preview**, rasmlar galereyasi, texnologiya teglari, kategoriya, Live/GitHub linklar, Featured/Published toggle, drag-and-drop tartib |
| 4 | **Xizmatlar (Services)** | CRUD, 3 tilli sarlavha/tavsif, ikonka tanlash (`Lucide` / WebP), faol/nofaol toggle, drag-and-drop |
| 5 | **Ish tajribasi (Experience)** | CRUD, kompaniya, lavozim, boshlanish/tugash sanasi ("Hozirgi vaqt"), 3 tilli tavsif, drag-and-drop |
| 6 | **Texnologiyalar (Skills)** | CRUD, nomi, kategoriyasi, ikonka (`Lucide` / WebP), bilish darajasi (ixtiyoriy), marquee'da ko'rsatish toggle, drag-and-drop |
| 7 | **Mijozlar fikrlari** | CRUD, mijoz ismi, lavozimi, avatari, reyting (1–5), 3 tilli fikr matni, ko'rsatish toggle, drag-and-drop |
| 8 | **Blog / Maqolalar** | CRUD, 3 tilli sarlavha/qisqa tavsif/Tiptap kontent, **Draft Preview**, muqova rasmi, teglar, o'qish vaqti, Draft/Published, SEO meta |
| 9 | **CV / Rezyume** | `UZ`, `RU`, `EN` tillari uchun alohida PDF yuklash, yangilash, ko'rish, o'chirish va yuklab olishlar statistikasi |
| 10 | **Xabarlar (Inbox)** | Contact formadan kelgan xabarlar ro'yxati, holat (`Yangi`, `O'qildi`, `Javob berildi`, `Arxiv`), Telegram yuborish holati + **"Qayta yuborish"** tugmasi, qidiruv/filtr, o'chirish |
| 11 | **Media Kutubxona** | Barcha yuklangan rasmlar/fayllarni ko'rish, yangi fayl yuklash (avtomatik WebP), URL nusxalash, **ishlatilmayotgan (orphan) fayllarni aniqlash va tozalash** |
| 12 | **Bo'limlar boshqaruvi** | Har bir bo'limni yoqish/o'chirish, drag-and-drop tartiblash va har bir bo'limning **3 tilli sarlavhalari (`navLabel`, `eyebrow`, `heading`, `subheading`)** ni tahrirlash |
| 13 | **Dizayn & Theme** | Tayyor preset palitralar + Light/Dark CSS variable ranglarini o'zgartirish, jonli preview, kontrast ogohlantirishi, "Default'ga qaytarish" |
| 14 | **Sozlamalar & Xavfsizlik** | Sayt nomi, logo, favicon, OG rasm, 3 tilli SEO meta, ijtimoiy tarmoqlar/aloqa kanallari, Footer matni, **Telegram Bot Token (AES-256-GCM shifrlangan, maskirovka qilingan) + Chat ID + "Test xabar yuborish"**, **Admin parolini o'zgartirish** |

---

## 7. Ma'lumotlar Bazasi Sxemasi (PostgreSQL / Prisma — Qisqacha)

Ko'p tilli matnlar `Json` (`{ "uz": "...", "ru": "...", "en": "..." }`) ko'rinishida saqlanadi:

- **`AdminConfig`**: `id`, `passwordHash`, `mustChangePassword` (Boolean, default `true`), `updatedAt`
- **`SiteSettings`**: `id`, `siteName`, `logoUrl`, `faviconUrl`, `ogImageUrl`, `seoTitle` (Json), `seoDescription` (Json), `footerText` (Json), `socialLinks` (Json[]), `telegramBotTokenEnc` (AES-256-GCM encrypted String), `telegramChatId`, `telegramEnabled`, `uiLabels` (Json — umumiy tugma/forma matnlari uchun)
- **`ThemeConfig`**: `id`, `activePreset`, `lightTokens` (Json), `darkTokens` (Json)
- **`SectionConfig`**: `id`, `key` (unique: `hero`, `about`, `projects`, `services`, `experience`, `skills`, `testimonials`, `blog`, `contact`), `navLabel` (Json), `eyebrow` (Json), `heading` (Json), `subheading` (Json), `isVisible`, `order`
- **`HeroContent`**: `id`, `badge` (Json), `title` (Json), `subtitle` (Json), `codeCard` (Json), `stats` (Json[]), `ctaPrimary` (Json), `ctaSecondary` (Json)
- **`AboutContent`**: `id`, `title` (Json), `bio` (Json), `avatarUrl`, `highlights` (Json[])
- **`Project`**: `id`, `slug` (unique), `title` (Json), `shortDesc` (Json), `caseStudy` (Json — sanitized HTML), `coverImage`, `gallery` (String[]), `techStack` (String[]), `category`, `liveUrl`, `githubUrl`, `isFeatured`, `isPublished`, `viewsCount`, `order`, `createdAt`, `updatedAt`
- **`Service`**: `id`, `title` (Json), `description` (Json), `icon`, `isVisible`, `order`
- **`Experience`**: `id`, `company`, `role` (Json), `description` (Json), `startDate`, `endDate`, `isCurrent`, `location` (Json), `order`
- **`Skill`**: `id`, `name`, `category`, `icon`, `level`, `showInMarquee`, `order`
- **`Testimonial`**: `id`, `authorName`, `authorRole` (Json), `avatarUrl`, `content` (Json), `rating`, `isVisible`, `order`
- **`BlogPost`**: `id`, `slug` (unique), `title` (Json), `excerpt` (Json), `content` (Json — sanitized HTML), `coverImage`, `tags` (String[]), `readingTime`, `isPublished`, `viewsCount`, `publishedAt`, `createdAt`, `updatedAt`
- **`SlugRedirect`**: `id`, `entityType` (`PROJECT` | `BLOG`), `oldSlug` (unique with `entityType`), `newSlug`, `createdAt`
- **`CvDocument`**: `id`, `lang` (unique: `uz` | `ru` | `en`), `fileUrl`, `fileName`, `downloadsCount`, `updatedAt`
- **`ContactMessage`**: `id`, `name`, `contact`, `subject`, `message`, `status` (`NEW` | `READ` | `REPLIED` | `ARCHIVED`), `telegramSent`, `telegramError`, `createdAt`
- **`MediaFile`**: `id`, `fileName`, `originalName`, `url`, `mimeType`, `size`, `createdAt`
- **`AnalyticsEvent`**: `id`, `type` (`PAGE_VIEW` | `PROJECT_VIEW` | `BLOG_VIEW` | `CV_DOWNLOAD`), `targetSlug`, `path`, `visitorHash` (IP+UA hash, deduplication uchun), `createdAt` — `@@index([type, createdAt])`, `@@index([visitorHash, targetSlug, createdAt])`

---

## 8. API Arxitekturasi (NestJS)

- **Public endpoints (`/api/public/...`):**
  - `GET /api/public/bootstrap?lang=uz` — Bosh sahifa uchun barcha kerakli ma'lumotlar (settings, theme, sections, hero, about, featured projects, services, experience, skills, testimonials, latest posts, active CVs)
  - `GET /api/public/projects` & `GET /api/public/projects/:slug` (eski slug bo'lsa `redirectTo` qaytaradi)
  - `GET /api/public/blog` & `GET /api/public/blog/:slug` (eski slug bo'lsa `redirectTo` qaytaradi)
  - `GET /api/public/cv/:lang/download` — PDF yuklab berish + hisoblagichni oshirish
  - `POST /api/public/contact` — Xabar saqlash + asinxron Telegram Bot yuborish (honeypot + rate-limited)
  - `POST /api/public/analytics/track` — Bot-filtrlovchi + 30 daqiqa deduplication bilan ko'rishni qayd etish
- **Auth endpoints (`/api/auth/...`):**
  - `POST /api/auth/login` (faqat `{ password }`, rate-limited, `mustChangePassword` qaytaradi)
  - `POST /api/auth/refresh`
  - `POST /api/auth/logout`
  - `GET /api/auth/me`
  - `PATCH /api/auth/password` (joriy parol + yangi parol, `mustChangePassword = false` qiladi)
- **Admin endpoints (`/api/admin/...` — barchasi `JwtAuthGuard` bilan himoyalangan; har write operatsiya Next.js `/api/revalidate` ni chaqiradi):**
  - Har bir modul uchun standart CRUD (`GET`, `POST`, `PATCH`, `DELETE`) + `PATCH /reorder`
  - `POST /api/admin/media/upload` (rasm WebP / PDF), `GET /api/admin/media/orphans`, `DELETE /api/admin/media/orphans`
  - `POST /api/admin/contact/:id/resend-telegram` (yetib bormagan xabarni qayta yuborish)
  - `POST /api/admin/settings/telegram/test` (Telegram Bot test xabari)
  - `GET /api/admin/analytics/summary?range=7d|30d|all`

---

## 9. Ishlab Chiqish Bosqichlari (Roadmap)

- **Phase 0:** Talablarni yig'ish, tanqidiy audit, `TZ.md` (v1.1) va `PROGRESS.md` tayyorlash ✅
- **Phase 1:** Stitch'da dizayn tayyorlash va MCP orqali ulash (rang tokenlari, layout, komponentlar)
- **Phase 2:** Loyiha skeleti (`frontend/`, `backend/`, `docker-compose.dev.yml`), Prisma sxema + seed data (eski sayt kontenti + `admin` parol + `SectionConfig` matnlari)
- **Phase 3:** Backend API (`auth` + CLI reset, `crypto`, `sanitize-html`, `revalidate`, barcha CRUD + `SlugRedirect`, `contact` + asinxron Telegram Bot, `media` + orphan cleanup, bot-filtrlovchi `analytics`)
- **Phase 4:** Ommaviy sayt (`frontend/[lang]`) — Stitch dizayn + CSS variables (Light/Dark) + 3 til + On-Demand ISR + Framer Motion animatsiyalar + Case Study + Blog + Draft Preview + Contact form
- **Phase 5:** Admin Panel (`frontend/admin`) — Login (+ majburiy parol almashtirish), Dashboard & Analytics, barcha 14 ta boshqaruv moduli
- **Phase 6:** Integratsiya, xavfsizlik va to'liq tekshiruv (XSS, rate-limit, CSRF, responsive, SEO, LCP, Telegram Bot, fallback tillar)
- **Phase 7:** VPS Deploy tayyorgarligi (`Dockerfile`lar, `docker-compose.yml`, `nginx/default.conf`, `scripts/backup.sh`, `DEPLOY.md`)
