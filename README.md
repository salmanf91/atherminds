# Atherminds Website

Marketing and service architecture website for **Atherminds** — a custom-software engineering studio in Mangaluru, India specializing in custom software, ERPNext implementation, Tally ERP sync, web/mobile applications, cloud infrastructure, and API automation.

## Tech Stack

- **Framework:** Next.js 16.4.3 (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI:** React 19.3, JavaScript
- **Styling:** Tailwind CSS (build-time PostCSS) + custom CSS tokens
- **Icons:** `lucide-react`
- **Email Delivery:** Resend REST API (`/api/contact`)

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
RESEND_API_KEY=
CONTACT_FROM_EMAIL=website@atherminds.com
CONTACT_TO_EMAIL=sales@atherminds.com
NEXT_PUBLIC_SITE_URL=https://atherminds.com
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build, Lint & Production Run

```bash
npm run lint
npm run build
npm run start
```

For process-managed server deployment (e.g., PM2 behind Nginx on Ubuntu), build first with `npm run build` and start with `pm2 start npm --name "atherminds" -- start -- -p 3015` (or reload the existing PM2 process after pulling and building).
