# English Spoken & Personality Development Institute Website

A modern, conversion-focused single-page website built with React, Vite, TypeScript, Tailwind CSS, Lucide React, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production files are generated in the `dist/` folder.

## Update institute details

Edit one central file:

- `src/config/siteConfig.ts`

Update these fields there:

- Institute name, short name, tagline, logo text
- Phone, WhatsApp number (digits with country code), email, address
- Google Maps embed URL and maps link
- Social media links
- WhatsApp prefilled messages
- Hero and About copy / images
- Course list
- Why Choose Us items
- Methodology steps
- Testimonial placeholders (replace with real reviews before launch)
- Footer text

WhatsApp links across the site (floating button, demo CTAs, course Learn More) all read from `siteConfig.contact.whatsappNumber`.

## Project structure

```text
education website/
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   └── favicon.svg
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── config/
│   │   └── siteConfig.ts
│   ├── utils/
│   │   └── whatsapp.ts
│   └── components/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Courses.tsx
│       ├── WhyChooseUs.tsx
│       ├── Methodology.tsx
│       ├── Testimonials.tsx
│       ├── CTABanner.tsx
│       ├── Contact.tsx
│       ├── Footer.tsx
│       ├── WhatsAppButton.tsx
│       └── ui/
│           ├── Button.tsx
│           ├── CourseCard.tsx
│           └── SectionHeading.tsx
└── README.md
```

## Enquiry form backend integration

The enquiry form validates input in the browser and prepares a payload. It does **not** send email or save to a database by itself.

In `src/components/Contact.tsx`, inside `handleSubmit`, after validation succeeds you can connect a real service, for example:

### Option A — Formspree / Getform / Basin

```ts
await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify(payload),
})
```

### Option B — Your own API

```ts
await fetch('/api/enquiries', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
})
```

### Option C — EmailJS

Use EmailJS (or similar) with a public key + email template, then send `payload` through their SDK.

Until one of these is connected, a successful submit only confirms validation and logs the payload for developers.

## Deployment

### Netlify

1. Push the project to GitHub (or drag `dist` after `npm run build`).
2. Create a new Netlify site from the repo.
3. Build command: `npm run build`
4. Publish directory: `dist`

### Vercel

1. Import the repository in Vercel.
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

### GitHub Pages / static hosting

1. Run `npm run build`
2. Upload the contents of `dist/`
3. If hosting under a subpath, set Vite `base` in `vite.config.ts`

## Remaining external integrations

1. Replace WhatsApp / phone / email / address placeholders in `siteConfig.ts`
2. Replace Google Maps embed URL with your institute location
3. Replace Unsplash demo images with your own classroom photos if desired
4. Replace testimonial placeholders with genuine student feedback
5. Connect the enquiry form to email, CRM, or database
6. Update social media URLs
7. Add a real logo image if you have one (swap the text logo in `Navbar.tsx`)

## Notes

- Testimonials are clearly marked as placeholders — do not publish fictional reviews as real ones.
- About section includes editable placeholders for history / faculty details that were not provided.
- No fake statistics or guaranteed placement / fluency claims are included.
