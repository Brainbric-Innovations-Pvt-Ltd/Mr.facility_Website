# Mr Facility — Website

> Public marketing website of Mr Facility: product overview, modules, enterprise demo requests and the
> legal pages (terms, privacy policy).

| | |
|---|---|
| **Product** | Mr Facility |
| **Owner** | TOT HYGIENE PRIVATE LIMITED |
| **Application** | Public website |
| **Hosting** | Vercel (project `mrfacility_website`) |
| **Status** | Production, actively maintained |
| **Classification** | Proprietary and confidential |

---

## Contents

- [Overview](#overview)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Security](#security)
- [Deployment (VPS, Docker)](#deployment-vps-docker)
- [Deployment (Vercel)](#deployment-vercel)
- [Development workflow](#development-workflow)
- [License and confidentiality](#license-and-confidentiality)

## Overview

The website introduces Mr Facility to prospects and collects **enterprise demo requests**. A request
is saved in the shared backend (`POST /public/demo-requests`) and appears in the Super Admin console
under *Application Requests*; while that route is unavailable the site falls back to its own e-mail
route (`app/api/send-demo-email`). The Terms and Privacy pages are loaded from the CMS of the backend.

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, framer-motion |
| State / data | Redux Toolkit + RTK Query |
| E-mail | nodemailer (SMTP), HTML templates in `lib/emails` |
| Analytics | Google Tag Manager |
| Hosting | Vercel |

## Getting started

Prerequisites: Node.js 20 LTS and npm 10.

```bash
npm ci
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Environment variables

`.env*` files are git-ignored and must **never** be committed. The full list with examples is in
`.env.example`; the production values are set in Vercel (see below).

| Name | Description |
|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | SMTP account for demo-request e-mails |
| `ADMIN_EMAIL` | Receives new demo-request notifications |
| `NEXT_PUBLIC_API_URL` | Shared backend base URL including `/api` |

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check without building |

## Project structure

```
app/                     routes (App Router)
  page.tsx               home page
  privacy-policy/, terms-and-conditions/   CMS-driven legal pages
  api/send-demo-email/   fallback e-mail route for demo requests
  robots.ts              robots.txt (search engines allowed, AI agents refused)
  layout.tsx             fonts, metadata, Google Tag Manager
components/              page sections (Hero, modules, CTA, Footer …)
lib/                     e-mail templates, HTML sanitising
store/                   Redux store and RTK Query services
public/, Assets/         images and logos
proxy.ts                 bot / AI-agent blocking (Next 16 replacement of middleware)
next.config.ts           security headers
vercel.json              Vercel settings
```

## Security

| Control | Where |
|---|---|
| AI crawlers / agents and site-copying tools (curl, wget, Scrapy, headless browsers …) get **403** on every page, script bundle and image; search engines stay allowed | `proxy.ts` |
| `robots.txt` refuses AI agents by name, keeps `/api/` out of search | `app/robots.ts` |
| `X-Robots-Tag: noai, noimageai`, `X-Frame-Options: DENY`, `nosniff`, HSTS, Referrer-Policy, Permissions-Policy, CSP `frame-ancestors 'none'`, COOP | `next.config.ts` |
| No `X-Powered-By` header, no source maps in production | `next.config.ts` |
| CMS HTML is sanitised before it is shown | `lib/sanitizeHtml.ts` |

Never commit secrets or `.env` files, and never log visitors' personal data.

## Deployment (VPS, Docker)

`www.mrfacility.in` can also run on the Ubuntu VPS: Next.js standalone build in Docker (`Dockerfile`,
`compose.yaml`) on `127.0.0.1:3005`, behind Nginx + HTTPS, deployed by GitHub Actions
(`.github/workflows/deploy.yml`) on every push to `main`. Full setup, secrets and operations:
[`deploy/README.md`](deploy/README.md).

## Deployment (Vercel)

Production is the Vercel project `mrfacility_website`. Every push to `main` deploys automatically
(`vercel.json` pins the framework to Next.js). To deploy by hand from a linked checkout:

```bash
vercel link --yes --project mrfacility_website
vercel --prod
```

Vercel blocks Git deployments whose commit author e-mail does not belong to a Git account
(for example a typo like `@gamil.com`), so check `git config user.email` before pushing.

### Environment variables in production (Vercel > Project > Settings > Environment Variables)

| Name | Purpose |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | SMTP account the demo form e-mails are sent from |
| `ADMIN_EMAIL` | Receives new demo-request notifications (default `contact@mrfacility.com`) |
| `NEXT_PUBLIC_API_URL` | Shared backend base URL including `/api` (production: `https://server.mrfacility.in/api`). Demo requests and the Terms / Privacy CMS pages use it. If unset, a production build falls back to `https://server.mrfacility.in/api` and `next dev` uses only this site's e-mail route. Inlined at build time, so redeploy without build cache after changing it |

See `.env.example` for the full list and examples.

## Development workflow

1. Pull the latest `main`.
2. Make a focused change.
3. `npx tsc --noEmit` and `npm run lint` must pass with no new errors.
4. Check the pages in the browser (desktop and mobile widths).
5. Commit with a clear message (`feat:`, `fix:`, `docs:`, `security:` …) and push to `main`
   (pushing deploys to production).

## License and confidentiality

**Copyright © 2026 TOT HYGIENE PRIVATE LIMITED. All rights reserved.**

This repository and everything in it (source code, designs, text, images and data) are proprietary and
confidential. No licence is granted. Without prior written permission from TOT HYGIENE PRIVATE LIMITED
you may not copy, modify, distribute, sell, sublicense, reverse engineer or rebuild this website or any
part of it, nor use it, its structure or its content to train, fine-tune or prompt any artificial
intelligence or machine-learning system, or let an automated agent copy or reproduce it.
Unauthorised use will be pursued under applicable law.
