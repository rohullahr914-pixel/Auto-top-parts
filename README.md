# Auto Top Parts

Premium automotive parts website and admin panel for Auto Top Parts Malaysia.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Node.js route handlers
- MySQL via `mysql2`
- JWT admin session cookies

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Database

Create the MySQL schema with:

```bash
mysql -u root -p < database/schema.sql
```

Update `.env.local` with your database credentials.

## Admin

Admin panel: `http://localhost:3000/admin`

Demo fallback login:

- Email: `ali.rezai.2002@icloud.com`
- Password: `rezai007`

Before production, set a strong `AUTH_SECRET`, replace the seeded admin password hash, and remove the demo fallback credentials in `src/app/api/auth/login/route.ts`.

## Logo

The current logo is a professional placeholder at:

- `public/brand/top-auto-parts-logo-cropped.jpeg`
- `public/brand/top-auto-parts-logo.jpeg`

Replace these with the company logo when provided. The same assets are used in the navbar, footer, favicon metadata, loading screen, and Open Graph branding.

## Key Paths

- Public homepage: `src/app/page.tsx`
- Product catalogue: `src/app/products/page.tsx`
- Product details: `src/app/products/[slug]/page.tsx`
- Contact page: `src/app/contact/page.tsx`
- Admin dashboard: `src/app/admin/page.tsx`
- Admin products: `src/app/admin/products/page.tsx`
- Admin settings: `src/app/admin/settings/page.tsx`
- API routes: `src/app/api`
- Shared data and config: `src/lib`
- Reusable components: `src/components`
- MySQL schema: `database/schema.sql`
