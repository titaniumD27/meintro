# Ahmed Alvi Rhythm — A Personal Introduction

A private, single-page personal introduction website designed for comfortable reading on phones and larger screens. It presents Ahmed Alvi Rhythm’s background, education, professional journey, family, faith and values, everyday interests, outlook on partnership, and future direction in a calm editorial format.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

For a production check:

```bash
npm run build
npm start
```

The build is a static export and writes the deployable site to `out/`. The `npm start` command serves that folder locally with Python’s built-in static server.

## Edit the written content

All personal information and long-form copy lives in [`data/content.ts`](./data/content.ts). Update the values there without changing the section components. The age shown in the profile is calculated from the date of birth at runtime.

## Replace the two photographs

There are exactly two personal-photograph slots:

- `public/images/hero-portrait.webp` — the background-removed hero portrait.
- `public/images/profile-portrait.webp` — the second portrait used in the introduction section.

Replace each neutral placeholder with the intended personal photograph, keeping the same filename. No stock images or generated human imagery are used.

There are also two separate company-logo slots used in the Professional Journey section:

- `public/images/chawmen-logo.webp` — the CHAWMEN logo shown above the “Visit my mall” button.
- `public/images/zenc-solutions-logo.webp` — the Zen-C Solutions logo shown above the “Visit my agency” button.

Replace these neutral logo placeholders with your actual company logos, keeping the filenames unchanged.

## Privacy

The page sets `noindex` and `nofollow` metadata by default, includes no analytics, and does not expose contact details or a public form. Keep the website URL private when sharing the introduction.

## Deploy

The site is a Next.js App Router project configured for static export. Run `npm run build`, then deploy the generated `out/` directory to a static host. The managed Webdev project can also be previewed and checkpointed from the project workspace.
