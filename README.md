This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

Production is the Vercel project `mrfacility_website`. Every push to `main` deploys automatically
(`vercel.json` pins the framework to Next.js). To deploy by hand from a linked checkout:

```bash
vercel link --yes --project mrfacility_website
vercel --prod
```

Vercel blocks Git deployments whose commit author e-mail does not belong to a Git account
(for example a typo like `@gamil.com`), so check `git config user.email` before pushing.

### Environment variables (Vercel > Project > Settings > Environment Variables)

| Name | Purpose |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | SMTP account the demo form e-mails are sent from |
| `ADMIN_EMAIL` | Receives new demo-request notifications (default `contact@mrfacility.com`) |
| `NEXT_PUBLIC_API_URL` | Shared backend base URL including `/api` (production: `https://server.mrfacility.in/api`). Demo requests and the Terms / Privacy CMS pages use it. If unset, a production build falls back to `https://server.mrfacility.in/api` and `next dev` uses only this site's e-mail route. Inlined at build time, so redeploy without build cache after changing it |

See `.env.example` for the full list and examples.
