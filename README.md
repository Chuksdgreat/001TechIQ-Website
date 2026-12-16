# 001TechIQ Website

Next.js 14 (App Router) + React. No database or UI library; fast, SEO-friendly and Vercel-ready.

## Run locally
```
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New > Project**, import the repo (framework is detected as Next.js).
3. Add the environment variables from `.env.example` under **Settings > Environment Variables**, then deploy.
4. Add your domain under **Settings > Domains** and set `NEXT_PUBLIC_SITE_URL` to it.

## Environment variables
| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only with country code, e.g. `234801XXXXXXX`. Powers the floating button and links. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shown in footer and contact page. |
| `NEXT_PUBLIC_SITE_URL` | Used for SEO, sitemap and social previews. |
| `RESEND_API_KEY` | Server-only. Sends form emails via resend.com. Never prefix with `NEXT_PUBLIC_`. |
| `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | Where enquiries are delivered and the sender address (verify your domain in Resend). |

Without the Resend keys the forms show a friendly "not configured" message instead of failing silently.

## Editing content
Almost everything is in **`lib/content.js`**: business details, social links, pillars, products, training, projects, testimonials and blog posts. Entries marked `PLACEHOLDER` must be replaced with real information. Do not publish testimonials, results or statistics that are not real and approved.
Page layouts are in `app/*/page.js`; reusable sections are in `components/Blocks.js`; styles and brand colours (CSS variables at the top) are in `app/globals.css`.

## Adding a new product
Add an object to `products` in `lib/content.js`:
```js
{ slug: "payroll", name: "Payroll System", blurb: "Short summary.", features: ["Feature one", "Feature two"] }
```
It appears automatically on the Home and Products pages, with Learn More and Request a Demo buttons.

## Adding screenshots
Each product has an `image` field in `lib/content.js` pointing to a placeholder in `public/products/`. Drop your real screenshot into that folder (PNG/JPG/WebP) and update the path. Logo and favicon: `public/images/logo.svg` and `app/icon.svg`.

(Alternative:) Put images in `public/`, then replace the `<Mock />` in `components/Blocks.js` with `<Image src="/products/name.png" alt="..." width={800} height={500} />` (from `next/image`). You can add an `image` field to each product to do this per product.

## Adding a blog post, project or testimonial
Add an item to `posts`, `projects` or `testimonials` in `lib/content.js`. For full article pages later, add a `app/blog/[slug]/page.js` or connect a CMS.

## Newsletter
`/api/subscribe` currently emails each new subscriber to your inbox. To use Mailchimp, Brevo or similar, edit `app/api/subscribe/route.js` and keep the API key in an environment variable.

## Security notes
Secrets are read only in server routes (`lib/mail.js`). Forms include a honeypot field and server-side validation. Add rate limiting (e.g. Vercel Firewall or Upstash) before heavy traffic.
