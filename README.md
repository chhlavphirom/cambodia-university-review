# Cambodia University Review (CUR)

A Next.js starter website for exploring higher-education institutions in Cambodia.

## Included
- Responsive homepage
- University directory with search, province, and institution-type filters
- University detail pages
- About page
- Login and registration UI placeholders
- Starter university dataset
- Prisma schema for PostgreSQL
- Reusable components and TypeScript types

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Optional database setup
1. Install/start PostgreSQL.
2. Copy `.env.example` to `.env` and update `DATABASE_URL`.
3. Run:
```bash
npm run db:generate
npm run db:push
```

The current pages use local starter data. Authentication, submitting reviews, and database persistence are not implemented yet.

## Data note
University names, locations, types, and founding years are starter content for development, not a verified official national registry. Confirm each institution's current status and historical details with official sources before publishing. A `null` founding year means it has not been entered.
