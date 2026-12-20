# SANNATA.me

Next.js site with localized pages and a production-ready analytics consent flow.

## Requirements

- Node.js 20+
- npm 10+

## Local Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Use `.env.local` for local development (do not commit it). Use `.env.example` as a template.

### Required in production

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`

### Optional

- `NEXT_PUBLIC_INTERNAL_HOSTS` (comma-separated hostnames marked as internal traffic)

## Security Notes

- Security response headers are applied in `middleware.ts`.

## Build and Start

```bash
npm run build
npm run start
```


