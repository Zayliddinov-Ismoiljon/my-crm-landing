# Markaz EDU CRM — Landing page

Next.js 16 (App Router) + Tailwind CSS 4. Qo'shimcha kutubxona yo'q: faqat `next`, `react`, `react-dom`.

- Sahifalar to'liq statik (SSG): `/uz` va `/ru`
- Brauzerga juda kam JS yuboriladi (faqat forma va mobil menyu uchun)
- Animatsiyalar faqat CSS'da (scroll-driven animations), ikonkalar inline SVG
- SEO: metadata, `hreflang`, canonical, JSON-LD (Organization, SoftwareApplication, FAQPage), `sitemap.xml`, `robots.txt`, har bir til uchun dinamik OG rasm

## Ishga tushirish

```bash
npm install
cp .env.example .env.local   # qiymatlarni to'ldiring
npm run dev                  # http://localhost:3002
```

## Environment o'zgaruvchilari

| O'zgaruvchi | Vazifasi |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://edu-markaz.uz` (canonical, sitemap va OG uchun) |
| `NEXT_PUBLIC_API_URL` | CRM backend manzili (`.../api/v1/`). Forma `POST public/demo-requests` ga yuboradi |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 (`G-XXXX`), bo'sh bo'lsa yuklanmaydi |
| `NEXT_PUBLIC_YM_ID` | Yandex Metrika hisoblagich raqami, bo'sh bo'lsa yuklanmaydi |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console tasdiqlash kodi |
| `YANDEX_VERIFICATION` | Yandex Webmaster tasdiqlash kodi |

> `NEXT_PUBLIC_*` qiymatlari **build vaqtida** kodga yoziladi, ularni o'zgartirsangiz `npm run build` ni qayta ishga tushiring.

**Demo so'rovlari:** forma brauzerdan to'g'ridan-to'g'ri backend'ga (`POST {NEXT_PUBLIC_API_URL}public/demo-requests`) yuboradi. Ariza bazaga yoziladi va Telegram guruhiga backend o'zi xabar beradi. Landing domeni (`https://edu-markaz.uz`) backend `.env` dagi `FRONTEND_URL` ro'yxatiga qo'shilishi kerak (CORS).

**Konversiya maqsadi:** forma yuborilganda GA4'ga `generate_lead` eventi, Yandex Metrika'ga `lead` maqsadi (reachGoal) yoziladi. Metrika'da `lead` identifikatorli JavaScript-maqsad yarating.

## Matnlarni tahrirlash

Barcha matnlar shu fayllarda: `messages/uz.json` va `messages/ru.json`. Ikkala faylning tuzilishi bir xil bo'lishi kerak, aks holda TypeScript xato beradi.

## Serverga joylash (PM2 + Nginx)

```bash
npm ci
npm run build
pm2 start ecosystem.config.cjs && pm2 save
```

Ilova `127.0.0.1:3001` da ishlaydi. Nginx namunasi:

```nginx
server {
    server_name edu-markaz.uz www.edu-markaz.uz;
    # listen 443 ssl; ... (certbot sozlamalari)

    if ($host = www.edu-markaz.uz) { return 301 https://edu-markaz.uz$request_uri; }

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;

    location /_next/static/ {
        proxy_pass http://127.0.0.1:3001;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```


## Deploydan keyin (SEO)

1. Google Search Console va Yandex Webmaster'ga saytni qo'shing, tasdiqlash kodlarini `.env` ga yozing
2. Ikkalasiga `https://edu-markaz.uz/sitemap.xml` ni yuboring
3. OG rasmni tekshiring: Telegram'da havolani yuborib ko'ring
