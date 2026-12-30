# Alkyora Website Architecture

## Tech Stack

- Next.js App Router with TypeScript
- Tailwind CSS v4 for styling
- Framer Motion for restrained section reveals
- Geist Sans and Geist Mono via `next/font`
- Content-first structure prepared for future bilingual expansion

## Folder Structure

The project uses the scaffolded `src/` layout:

- `src/app/` contains route segments, metadata, and page composition.
- `src/components/layout/` contains the shared header, footer, and navigation.
- `src/components/sections/` contains homepage and reusable marketing sections.
- `src/components/templates/` contains reusable page templates.
- `src/components/ui/` contains small design primitives.
- `src/components/home/` contains the home sections. Inner pages (Services, Contact, About, Resources) reuse them.
- `src/content/en/` contains English content. All the home and services copy is in `home.ts`.
- `src/content/es/` is reserved for future Spanish content.
- `src/lib/` contains SEO, schema, constants, and utility helpers.
- `public/og/` contains Open Graph artwork placeholders.
- `docs/` contains architecture and brand notes, plus the briefs approved with Diego (`home-brief.md`, `paginas-brief.md`).

## Main Components

- `src/app/page.tsx` assembles the home page. One action everywhere: "Book a free diagnosis", which goes to the form in `Book`.
- `MotionRoot` reveals sections on scroll; `ToolsStrip` has the pause button for every looping animation.
- `Guide` ("Which one do I need?") recommends a service and pre-fills the form through `src/lib/prefill.ts`.
- `Pricing` renders every service and price; `/services` reuses it.
- `LeadMagnetSection` contains the checklist form.
- Old URLs (old service pages, free mini review, risk scanner, empty pages) are permanent redirects in `next.config.ts`.

## Content Structure

English content lives in `src/content/en/`:

- `home.ts` for the home page, services, prices, questions and the inner page texts.
- `about.ts`, `legal.ts`, `resources.ts`.
- `navigation.ts` for header and footer links.

## Adding Spanish Later

1. Mirror English files under `src/content/es/`.
2. Introduce a locale selector or route segment such as `src/app/[locale]/`.
3. Load content by locale through a small dictionary helper.
4. Keep service slugs stable where possible, or add localized slug mapping if Spanish URLs are required.

## Form Integrations

The checklist lead magnet already has a functional first step:

- `src/components/sections/LeadMagnetSection.tsx` submits the form.
- `src/app/api/checklist-lead/route.ts` validates the lead, sends a best-effort server-side POST to n8n, and returns the checklist download URL.
- `src/app/api/contact/route.ts` validates contact requests and sends them to n8n.
- `public/downloads/ai-automation-security-checklist.pdf` is the downloadable PDF.
- `N8N_CHECKLIST_WEBHOOK_URL` configures the n8n webhook endpoint.
- `N8N_CONTACT_WEBHOOK_URL` configures the contact form n8n webhook endpoint.
- `N8N_CONTACT_WEBHOOK_HEADER_NAME` and `N8N_CONTACT_WEBHOOK_HEADER_VALUE` are the key for a webhook protected with n8n "Header Auth" (same name and value as the n8n credential). Leave both empty if the webhook has no key; setting only one makes every submission fail on purpose. The checklist has the same pair (`N8N_CHECKLIST_WEBHOOK_HEADER_*`).
- The contact payload uses the field names of the n8n workflow `alkyora-contact-form`: `name`, `email`, `companyOrProjectName`, `whatAreYouBuilding`, `needHelpWith`, `timeline`, `budgetRange`, `message`, `locale` (always `"en"`, so the workflow sends the English auto-reply), `source`, `submittedAt`. Fields the visitor left blank are sent empty.

Recommended next steps:

- Extend the n8n workflow to send leads to an email marketing tool, CRM, Google Sheet, or notification channel.
- Add an n8n error workflow: the site only knows that n8n accepted the data, not that the notification reached the owner.
- Avoid exposing webhook secrets in client-side code.

## Vercel Deployment

The site is compatible with Vercel production deployment using the standard Next.js framework preset.

Production settings:

- Build command: `npm run build`
- Install command: `npm install`
- Output directory: managed by Next.js and Vercel
- Node runtime: Vercel default for the selected Next.js version
- Production domain: `https://alkyora.com`

Environment variables:

- `NEXT_PUBLIC_SITE_URL=https://alkyora.com`
- `N8N_CHECKLIST_WEBHOOK_URL=<your n8n production webhook URL>`
- `N8N_CONTACT_WEBHOOK_URL=<your n8n production contact webhook URL>`
- `N8N_CONTACT_WEBHOOK_HEADER_NAME=<header name from the n8n Header Auth credential>`
- `N8N_CONTACT_WEBHOOK_HEADER_VALUE=<its value; only in Vercel, never in the code>`

Pre-deployment checklist:

1. Run `npm run lint`.
2. Run `npm run build`.
3. Confirm `NEXT_PUBLIC_SITE_URL` is set to `https://alkyora.com` in Vercel.
4. Confirm `N8N_CHECKLIST_WEBHOOK_URL` uses the production n8n webhook URL.
5. Confirm `N8N_CONTACT_WEBHOOK_URL` uses the production n8n contact webhook URL, and that the two `N8N_CONTACT_WEBHOOK_HEADER_*` values match the n8n credential.
6. Send one real test from the live form and check the Google Sheet, the owner email and the English auto-reply.
7. Confirm `/downloads/ai-automation-security-checklist.pdf` loads from the deployed domain.
8. Submit the checklist form once in production and confirm the lead arrives in n8n.
9. Submit the contact form once in production and confirm the lead arrives in n8n.
11. Have a lawyer review `src/content/en/legal.ts`, and make sure no text in square brackets is left in `src/`.

Important notes:

- The checklist webhook is best-effort. The PDF URL is returned right away. If the notification then fails, the API logs it with the tag `[lead-not-delivered]` and sends an alert through the contact webhook.
- The contact and free mini review webhooks are strict. If the variable is missing or n8n fails, the visitor sees an error with the contact email. Success is never reported unless n8n accepted the data.
- In each n8n Webhook node, set Respond to "When Last Node Finishes", and keep the workflow under 10 seconds. With "Immediately", the site reports success before the notification is sent.
- The n8n webhook URL must stay server-side. Do not prefix it with `NEXT_PUBLIC_`.
- SEO metadata, canonical URLs, Open Graph URLs, and JSON-LD use `NEXT_PUBLIC_SITE_URL`, defaulting to `https://alkyora.com`.

## Form Protections

All three routes share `src/lib/form-server.ts`:

- A hidden field that only bots fill in.
- Submissions sent less than 3 seconds after the form opened are rejected.
- A maximum length per field, listed in `src/lib/form-fields.ts`.
- At most 5 requests per minute per visitor and form. This count lives in memory, so each server instance counts on its own. For a hard limit, add a rate limit rule in the Vercel firewall.

The Free Mini Review was removed on 2026-12-29: the free diagnosis (the contact form) replaces it, and `/free-mini-review` redirects to `/contact`. `N8N_FREE_REVIEW_WEBHOOK_URL` is no longer used.
