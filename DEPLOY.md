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
