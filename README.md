# SANEJO Agribusiness

Single-page website for SANEJO Agribusiness Ltd, built with Next.js 16, TypeScript, Framer Motion, and Lucide icons.

## Local development

Requirements: Node.js 20.9 or newer and npm 10.

```sh
npm ci
npm run dev
```

Open <http://localhost:3000>. Run the checks with:

```sh
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

The Playwright suite needs Chromium. Install it once with `npx playwright install chromium`.

## Vercel deployment

1. Push this project to a GitHub repository and import it in Vercel.
2. Keep the detected Next.js framework, build command, and output settings.
3. Add the environment variables below under Vercel Project Settings. Set them for Preview and Production as appropriate, then deploy.
4. Add your custom domain in Vercel and update `NEXT_PUBLIC_SITE_URL` to that final HTTPS URL, then redeploy.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL, sitemap, robots, and structured data |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Recommended | International WhatsApp number with digits only |
| `RESEND_API_KEY` | For email | Resend API key for contact and quote delivery |
| `CONTACT_TO_EMAIL` | For email | Inbox receiving website messages |
| `CONTACT_FROM_EMAIL` | For email | Sender address verified with Resend |

The site builds without Resend credentials, but form submissions will show a WhatsApp fallback until all three email variables are configured and the sender domain is verified.

## Launch notes

- Confirm phone, email, WhatsApp number, crop availability, opening hours, and location details before launch.
- Confirm permission to publish partner names, marks, and every supplied photograph.
- Check the map and contact form on the Vercel preview before assigning the production domain.
- The map uses OpenStreetMap; its frame origin is included in the Content Security Policy in `next.config.ts`.
- The local `main` branch is initialized. Add the GitHub remote, create the first commit, and push before importing the repository into Vercel.
