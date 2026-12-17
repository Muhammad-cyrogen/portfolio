# VPS Deploy Qo'llanmasi (`DEPLOY.md`)

## 1. Minimal VPS talablari
- **RAM:** kamida **2 GB** (1 GB bo'lsa, kamida 2 GB swap yarating)
- **OS:** Ubuntu 22.04 / 24.04 LTS
- **O'rnatilgan bo'lishi kerak:** `git`, `docker`, `docker compose`

## 2. Loyihani serverga olish va `.env` sozlash
```bash
git clone https://github.com/Muhammad-cyrogen/portfolio.git /opt/portfolio
cd /opt/portfolio
cp .env.example .env
nano .env
```

`.env` ichida **albatta** quyidagilarni kuchli qiymatlarga almashtiring:
- `POSTGRES_PASSWORD`
- `JWT_ACCESS_SECRET` (kamida 32 belgi)
- `JWT_REFRESH_SECRET` (kamida 32 belgi)
- `ENCRYPTION_KEY` (64 ta hex belgi: `openssl rand -hex 32`)
- `REVALIDATE_SECRET` (`openssl rand -hex 24`)
- `NEXT_PUBLIC_SITE_URL` (`https://sizning-domeningiz.uz`)

## 3. Ishga tushirish va Boshlang'ich Seed
```bash
docker compose up -d --build
# Boshlang'ich ma'lumotlar (eski sayt loyihalari, xizmatlar, skills, admin paroli):
docker compose exec backend npm run prisma:seed
```

## 4. Birinchi marta Admin Panelga kirish
1. `https://sizning-domeningiz.uz/admin` sahifasini oching.
2. Vaqtinchalik parol `admin` bilan kiring.
3. Yuqoridagi ogohlantirish orqali **Sozlamalar** bo'limiga o'tib, darhol yangi kuchli parol o'rnating va **Telegram Bot Token + Chat ID** ni ulab, **"Test xabar yuborish"** ni bosing.

## 5. Parolni unutib qo'ysangiz (CLI Recovery)
```bash
docker compose exec backend npm run admin:reset-password
```

## 6. Kunlik avtomatik Backup (Cron)
```bash
chmod +x /opt/portfolio/scripts/backup.sh
crontab -e
# Har kuni soat 03:00 da backup:
0 3 * * * cd /opt/portfolio && ./scripts/backup.sh >> /var/log/portfolio-backup.log 2>&1
```

---

## 7. 100% TEKIN Deploy (Vercel + Render + Supabase + cron-job.org)

Agar VPS o'rniga bepul bulut servislaridan foydalanmoqchi bo'lsangiz:

### A. Supabase (PostgreSQL Baza)
1. [supabase.com](https://supabase.com) da yangi loyiha oching.
2. **Project Settings -> Database -> Connection string (URI)** dan `DATABASE_URL` ni oling.

### B. Render (NestJS Backend)
1. [render.com](https://render.com) -> **New Web Service** -> `Muhammad-cyrogen/portfolio` reposini tanlang.
2. **Root Directory:** `backend`
3. **Build Command:** `npm ci && npx prisma generate && npm run build`
4. **Start Command:** `npx prisma migrate deploy && node dist/main.js`
5. **Health Check Path:** `/api/health`
6. **Environment Variables:**
   - `NODE_ENV=production`
   - `DATABASE_URL=<Supabase PostgreSQL URI>`
   - `FRONTEND_URL=https://muhammadyusuf-uz.vercel.app`
   - `JWT_ACCESS_SECRET=<32+ belgi>`
   - `JWT_REFRESH_SECRET=<32+ belgi>`
   - `ENCRYPTION_KEY=<64 hex belgi>`
   - `REVALIDATE_SECRET=<24+ belgi>`
   - `ADMIN_INITIAL_PASSWORD=admin`
7. Deploy bo'lgach, Render Shell'da bir marta seed qiling: `npm run prisma:seed`

### C. Vercel (Frontend — `https://muhammadyusuf-uz.vercel.app`)
Vercel Project Settings -> **Environment Variables** ga quyidagilarni qo'shib Redeploy qiling:
- `NEXT_PUBLIC_API_URL=/api` *(Next.js ichidagi Same-Origin BFF Proxy orqali cookie muammosiz ishlaydi)*
- `INTERNAL_API_URL=https://<sizning-render-app>.onrender.com/api`
- `NEXT_PUBLIC_SITE_URL=https://muhammadyusuf-uz.vercel.app`
- `REVALIDATE_SECRET=<Render bilan bir xil secret>`

### D. cron-job.org (Render uxlab qolmasligi uchun)
- [cron-job.org](https://cron-job.org) da har **14 daqiqada** `https://<sizning-render-app>.onrender.com/api/health` ga `GET` ping qo'ying.

