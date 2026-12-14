# Montage Media Haus
Responsive multi-page Next.js + TypeScript website with cinematic dark homepage, light inner pages, service detail routes, portfolio, rate card, journal, testimonials, WhatsApp contact and Supabase-ready admin dashboard.

## Run locally
Node.js 20+. Run npm install, copy .env.example to .env.local, add Supabase URL and anon key, then npm run dev.

## Admin setup
Create a Supabase project. Run supabase/schema.sql in SQL Editor. Create administrator accounts in Supabase Authentication. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to Vercel. The dashboard at /admin supports secure login and portfolio project management. Extend the CMS for blog, service and enquiry workflows as needed.

## Company
Montage Media Haus · Accra, Ghana · info@montagemediahaus.com
